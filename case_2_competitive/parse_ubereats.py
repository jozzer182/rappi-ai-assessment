"""
Uber Eats HTML Parser — Extracts store & product data from saved HTML pages.
Usage: python parse_ubereats.py <html_file> [--output <csv_file>]

Uber Eats renders menu sections in the DOM with data-testid attributes.
Store-level info comes from JSON-LD structured data.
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


def parse_price(text):
    """Extract numeric price from strings like '$149.00' or 'MX$99'."""
    if not text:
        return None
    m = re.search(r"\$?([\d,]+(?:\.\d+)?)", text.replace(",", ""))
    if m:
        return float(m.group(1))
    return None


def extract_store_info(soup):
    """Extract store metadata from JSON-LD and meta tags."""
    info = {}

    # JSON-LD Restaurant
    for jl in soup.find_all("script", type="application/ld+json"):
        if not jl.string or "Restaurant" not in jl.string:
            continue
        try:
            rd = json.loads(jl.string)
            if rd.get("@type") != "Restaurant":
                continue
            info["store_name"] = rd.get("name")
            info["store_url"] = rd.get("@id")

            # Extract store ID from URL (UUID in path)
            if info["store_url"]:
                m = re.search(r"/store/[^/]+/([A-Za-z0-9_-]+)", info["store_url"])
                info["store_id"] = m.group(1) if m else None
            else:
                info["store_id"] = None

            info["price_range"] = rd.get("priceRange")

            cuisine = rd.get("servesCuisine", [])
            if isinstance(cuisine, list):
                info["categories"] = ", ".join(cuisine)
            else:
                info["categories"] = str(cuisine)

            agg = rd.get("aggregateRating", {})
            info["rating"] = agg.get("ratingValue")
            info["rating_count"] = str(agg.get("reviewCount", "")) if agg.get("reviewCount") else None

            addr = rd.get("address", {})
            info["store_address"] = addr.get("streetAddress", "")

            info["delivery_time"] = None
            info["delivery_fee"] = None
            info["delivery_fee_amount"] = None
            info["store_promotions"] = ""
            break
        except (json.JSONDecodeError, AttributeError):
            pass

    # Fallback from meta tags
    if not info.get("store_name"):
        og_title = soup.find("meta", property="og:title")
        if og_title:
            info["store_name"] = og_title.get("content", "").split(" Men")[0]
    if not info.get("store_url"):
        og_url = soup.find("meta", property="og:url")
        if og_url:
            info["store_url"] = og_url.get("content")

    return info


def extract_products(soup):
    """Extract all products from DOM catalog sections."""
    products = []
    seen_uuids = set()

    # Find all vertical grid sections (main menu sections)
    sections = soup.find_all(attrs={"data-testid": "store-catalog-section-vertical-grid"})

    for section in sections:
        # Category name from h2 or h3
        header = section.find("h3") or section.find("h2")
        category = header.get_text(strip=True) if header else "Sin categoría"

        # Each store-item-{UUID} div
        items = section.find_all(attrs={"data-testid": re.compile(r"^store-item-")})

        for item in items:
            testid = item.get("data-testid", "")
            uuid = testid.replace("store-item-", "")

            # Skip duplicates
            dedup_key = "{}_{}".format(uuid, category)
            if dedup_key in seen_uuids:
                continue
            seen_uuids.add(dedup_key)

            product = {}
            product["category"] = category
            product["product_id"] = uuid

            # Extract all text spans
            spans = item.find_all("span")
            texts = [s.get_text(strip=True) for s in spans if s.get_text(strip=True)]

            # Parse span sequence:
            # [name, current_price, (original_price), (separator), (rating), (description), (discount), ...]
            product["name"] = None
            product["description"] = None
            product["current_price"] = None
            product["original_price"] = None
            product["discount"] = None
            product["discount_pct"] = None
            product["item_rating"] = None
            product["item_rating_count"] = None

            price_count = 0
            for text in texts:
                # Skip bullet separators and duplicate discount tags
                if text == "\u2022" or text == ".":
                    continue

                # Price pattern
                if re.match(r"^\$[\d,.]+$", text):
                    price_val = parse_price(text)
                    if price_count == 0:
                        product["current_price"] = price_val
                    elif price_count == 1:
                        # Second price is original (higher)
                        product["original_price"] = price_val
                    price_count += 1
                    continue

                # Discount pattern like "- 37%"
                dm = re.match(r"^-\s*(\d+)%$", text)
                if dm:
                    if not product["discount"]:
                        product["discount"] = "{}% OFF".format(dm.group(1))
                        product["discount_pct"] = float(dm.group(1))
                    continue

                # Rating pattern like "93% (105)" or "91%\xa0(48)"
                rm = re.match(r"^(\d+)%\s*\((\d+)\)$", text.replace("\xa0", " "))
                if rm:
                    product["item_rating"] = float(rm.group(1))
                    product["item_rating_count"] = rm.group(2)
                    continue

                # Favorites label like "#1 de tus favoritos"
                if text.startswith("#") and "favorito" in text.lower():
                    continue

                # Name (first non-price, non-special text)
                if not product["name"]:
                    product["name"] = text
                    continue

                # Description (longer text after name)
                if not product["description"] and len(text) > 15:
                    product["description"] = text
                    continue

            # Availability — Uber shows all rendered items as available
            product["available_now"] = True
            product["available_hours"] = None

            # Image URL
            imgs = item.find_all("img")
            if imgs:
                product["image_url"] = imgs[0].get("src")
            else:
                product["image_url"] = None

            products.append(product)

    return products


def main():
    # Parse arguments
    html_path = sys.argv[1] if len(sys.argv) > 1 else "case_2_competitive/data_raw/uber_test.html"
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

    # Extract store info
    store = extract_store_info(soup)
    print("=" * 70)
    print("STORE INFO")
    print("=" * 70)
    for k, v in store.items():
        print("  {}: {}".format(k, v))

    # Extract products
    products = extract_products(soup)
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
        if p.get("item_rating"):
            print("    Rating: {}% ({})".format(p["item_rating"], p.get("item_rating_count", "")))
        if p.get("description"):
            print("    Desc: {}".format(p["description"][:80]))

    # Discount summary
    discounted = [p for p in products if p.get("discount")]
    if discounted:
        print("\n{}".format("=" * 70))
        print("DISCOUNTED PRODUCTS: {}".format(len(discounted)))
        print("=" * 70)
        for p in discounted:
            print("  {} — MX${} (was MX${}, {})".format(
                p["name"], p["current_price"], p["original_price"], p["discount"]))

    # Build combined output for CSV/JSON
    scrape_meta = {
        "platform": "uber_eats",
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
