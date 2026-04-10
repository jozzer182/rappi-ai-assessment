"""
Rappi HTML Parser — Extracts store & product data from saved HTML pages.
Usage: python parse_rappi.py <html_file> [--output <csv_file>]

Rappi uses Next.js and embeds all store/product data in a <script id="__NEXT_DATA__">
JSON blob, so we parse JSON directly instead of scraping DOM elements.
"""

import re
import json
import csv
import sys
from pathlib import Path
from datetime import datetime, timezone

try:
    from bs4 import BeautifulSoup
except ImportError:
    print("Installing beautifulsoup4...")
    import subprocess
    subprocess.check_call([sys.executable, "-m", "pip", "install", "beautifulsoup4"])
    from bs4 import BeautifulSoup

RAPPI_IMAGE_BASE = "https://images.rappi.com.mx/products/"


def extract_store_info(store_data):
    """Extract store-level metadata from the __NEXT_DATA__ fallback object."""
    info = {}
    info["store_name"] = store_data.get("name")
    info["store_id"] = str(store_data.get("id", ""))
    info["store_url"] = None  # Will be set from canonical link

    # Categories string like "Hamburguesas · Comida Rápida · Postres"
    cats = store_data.get("categories", "")
    if isinstance(cats, list):
        info["categories"] = ", ".join(cats)
    else:
        # Already a string with · separators
        info["categories"] = str(cats).replace(" · ", ", ") if cats else ""

    info["price_range"] = None  # Rappi doesn't expose price range like DiDi

    info["rating"] = store_data.get("rating")
    info["rating_count"] = None  # Not in fallback data

    # Delivery
    eta = store_data.get("eta")
    if isinstance(eta, dict):
        info["delivery_time"] = "{}-{} min".format(eta.get("min", ""), eta.get("max", ""))
    elif eta:
        info["delivery_time"] = str(eta)
    else:
        info["delivery_time"] = None

    delivery_price = store_data.get("deliveryPrice", 0)
    if delivery_price and delivery_price > 0:
        info["delivery_fee"] = "MX${}".format(delivery_price)
        info["delivery_fee_amount"] = float(delivery_price)
    else:
        info["delivery_fee"] = "Gratis"
        info["delivery_fee_amount"] = 0.0

    # Promotions
    promo = store_data.get("promotionMessage", "")
    info["store_promotions"] = promo if promo else ""

    return info


def extract_products(store_data):
    """Extract all products from corridors in the __NEXT_DATA__ fallback."""
    products = []
    corridors = store_data.get("corridors", [])

    for corridor in corridors:
        category = corridor.get("name", "Sin categoría")
        items = corridor.get("products", [])

        for item in items:
            product = {}
            product["category"] = category
            product["product_id"] = str(item.get("id", ""))
            product["name"] = item.get("name")
            product["description"] = item.get("description")

            # Prices — Rappi uses 'price' (current) and 'realPrice' (original)
            price = item.get("price")
            real_price = item.get("realPrice")
            discount_pct = item.get("discountInPercent", 0)
            discount_text = item.get("discountText", "")

            if discount_pct and discount_pct > 0 and real_price and real_price != price:
                product["current_price"] = float(price) if price else None
                product["original_price"] = float(real_price) if real_price else None
                product["discount"] = discount_text if discount_text else "{}% OFF".format(discount_pct)
                product["discount_pct"] = float(discount_pct)
            else:
                product["current_price"] = float(price) if price else None
                product["original_price"] = None
                product["discount"] = None
                product["discount_pct"] = None

            # Availability
            product["available_now"] = bool(item.get("isAvailable", True))
            product["available_hours"] = None  # Rappi doesn't show time windows in this data

            # Image URL
            img = item.get("image", "")
            if img:
                if img.startswith("http"):
                    product["image_url"] = img
                else:
                    product["image_url"] = RAPPI_IMAGE_BASE + img
            else:
                product["image_url"] = None

            products.append(product)

    return products


def extract_jsonld_rating(soup):
    """Try to get rating count from JSON-LD (not available in fallback)."""
    for script in soup.find_all("script", type="application/ld+json"):
        if not script.string or "Restaurant" not in script.string:
            continue
        try:
            data = json.loads(script.string)
            agg = data.get("aggregateRating", {})
            if agg:
                return {
                    "rating": agg.get("ratingValue"),
                    "rating_count": str(agg.get("reviewCount", "")),
                }
        except (json.JSONDecodeError, AttributeError):
            pass
    return {}


def main():
    # Parse arguments
    html_path = sys.argv[1] if len(sys.argv) > 1 else "case_2_competitive/data_raw/rappi_test.html"
    output_flag = "--output" in sys.argv
    if output_flag:
        idx = sys.argv.index("--output")
        output_path = sys.argv[idx + 1]
    else:
        output_path = None

    # Read HTML
    path = Path(html_path)
    if not path.exists():
        print("ERROR: File not found: {}".format(html_path))
        sys.exit(1)

    html = path.read_text(encoding="utf-8", errors="replace")
    soup = BeautifulSoup(html, "html.parser")

    # Extract __NEXT_DATA__
    script = soup.find("script", id="__NEXT_DATA__")
    if not script or not script.string:
        print("ERROR: No __NEXT_DATA__ found. Is this a Rappi store page?")
        sys.exit(1)

    next_data = json.loads(script.string)
    page_props = next_data.get("props", {}).get("pageProps", {})
    fallback = page_props.get("fallback", {})

    if not fallback:
        print("ERROR: No fallback data in __NEXT_DATA__.")
        sys.exit(1)

    # The fallback has one key (SWR cache key) whose value is the store object
    store_data = list(fallback.values())[0]

    # Extract store info
    store = extract_store_info(store_data)

    # Enrich with JSON-LD rating count
    jsonld_extra = extract_jsonld_rating(soup)
    if jsonld_extra.get("rating_count"):
        store["rating_count"] = jsonld_extra["rating_count"]

    # Canonical URL
    canon = soup.select_one('link[rel="canonical"]')
    if canon:
        store["store_url"] = canon.get("href")

    print("=" * 70)
    print("STORE INFO")
    print("=" * 70)
    for k, v in store.items():
        print("  {}: {}".format(k, v))

    # Extract products
    products = extract_products(store_data)
    print("\n{}".format("=" * 70))
    print("PRODUCTS EXTRACTED: {}".format(len(products)))
    print("=" * 70)

    # Summary by category
    cats = {}
    for p in products:
        cat = p["category"]
        cats[cat] = cats.get(cat, 0) + 1
    print("\nCategories:")
    for cat, count in cats.items():
        print("  {}: {} items".format(cat, count))

    # Print sample products
    print("\n{}".format("=" * 70))
    print("SAMPLE PRODUCTS (first 5)")
    print("=" * 70)
    for p in products[:5]:
        print("\n  [{}] {}".format(p["category"], p["name"]))
        print("    Price: MX${}".format(p["current_price"]), end="")
        if p.get("original_price"):
            print(" (was MX${}, {})".format(p["original_price"], p.get("discount", "")), end="")
        print()
        if p.get("description"):
            print("    Desc: {}".format(p["description"][:80]))
        if not p.get("available_now"):
            print("    NOT AVAILABLE")

    # Build combined output for CSV/JSON
    scrape_meta = {
        "platform": "rappi",
        "scrape_timestamp": datetime.now(timezone.utc).isoformat(),
        "source_file": str(path.name),
        "address": "Av. Presidente Masaryk 61, Polanco, CDMX",
        "address_zone": "Polanco",
        "address_type": "Wealthy",
    }

    # Enrich each product with store + meta data
    rows = []
    for p in products:
        row = {**scrape_meta, **store}
        row.update(p)
        rows.append(row)

    # Determine output path
    if not output_path:
        output_path = str(path.with_suffix(".csv"))

    # Write CSV
    if rows:
        fieldnames = list(rows[0].keys())
        with open(output_path, "w", newline="", encoding="utf-8") as f:
            writer = csv.DictWriter(f, fieldnames=fieldnames)
            writer.writeheader()
            writer.writerows(rows)
        print("\nCSV written: {} ({} rows)".format(output_path, len(rows)))

    # Also write JSON
    json_path = str(Path(output_path).with_suffix(".json"))
    with open(json_path, "w", encoding="utf-8") as f:
        json.dump({
            "meta": scrape_meta,
            "store": store,
            "products": products,
        }, f, ensure_ascii=False, indent=2)
    print("JSON written: {}".format(json_path))

    return rows


if __name__ == "__main__":
    main()
