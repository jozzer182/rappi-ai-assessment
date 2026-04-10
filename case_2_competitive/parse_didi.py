"""
DiDi Food HTML Parser — Extracts store & product data from saved HTML pages.
Usage: python parse_didi.py <html_file> [--output <csv_file>]
"""

import re
import json
import csv
import sys
from pathlib import Path
from html.parser import HTMLParser
from datetime import datetime, timezone

# ---------------------------------------------------------------------------
# Lightweight HTML helpers (no external deps needed)
# ---------------------------------------------------------------------------

try:
    from bs4 import BeautifulSoup
except ImportError:
    print("Installing beautifulsoup4...")
    import subprocess
    subprocess.check_call([sys.executable, "-m", "pip", "install", "beautifulsoup4"])
    from bs4 import BeautifulSoup


def parse_price(text):
    """Extract numeric price from strings like 'MX$99.00' or ' MX$185.00 '."""
    if not text:
        return None
    m = re.search(r"MX?\$?([\d,]+(?:\.\d+)?)", text.replace(",", ""))
    if m:
        return float(m.group(1))
    return None


def parse_discount(text):
    """Extract discount string like '46% OFF'."""
    if not text:
        return None
    m = re.search(r"(\d+%\s*OFF)", text, re.IGNORECASE)
    return m.group(1).strip() if m else None


def extract_store_info(soup: BeautifulSoup) -> dict:
    """Extract store-level metadata."""
    info = {}

    # Store name
    name_el = soup.select_one("h1.shop-name")
    info["store_name"] = name_el.get_text(strip=True) if name_el else None

    # Store URL from canonical link
    canon = soup.select_one('link[rel="canonical"]')
    info["store_url"] = canon["href"] if canon else None

    # Store ID from canonical URL
    if info["store_url"]:
        m = re.search(r"/store/(\d+)/", info["store_url"])
        info["store_id"] = m.group(1) if m else None
    else:
        info["store_id"] = None

    # Rating & count — look for the star icon line
    rating_lines = soup.select(".shop-rating .rich-text-line")
    for line in rating_lines:
        text = line.get_text(strip=True)
        # Price range like "$$"
        if re.match(r"^\$+$", text):
            info["price_range"] = text
        # Categories
        elif "," in text and not re.search(r"\d", text):
            info["categories"] = text
        # Rating like "3.9(10000+)"
        m = re.search(r"([\d.]+)\(([\d,+]+)\)", text)
        if m:
            info["rating"] = float(m.group(1))
            info["rating_count"] = m.group(2)

    # Delivery time
    service_items = soup.select(".shop-service .service-item")
    for si in service_items:
        title_el = si.select_one(".title")
        content_el = si.select_one(".content-info")
        if not title_el or not content_el:
            continue
        title_text = title_el.get_text(strip=True)
        content_text = content_el.get_text(strip=True)
        if "entrega" in title_text.lower() or "tarifa" in title_text.lower():
            info["delivery_fee"] = content_text
            info["delivery_fee_amount"] = parse_price(content_text)
        elif "min" in content_text.lower() or "repartidor" in title_text.lower():
            info["delivery_time"] = content_text

    # Active discounts/promotions
    discount_tags = soup.select(".shop-discount-wrapper .discount-tag")
    info["store_promotions"] = [
        dt.get_text(strip=True) for dt in discount_tags
    ]

    return info


def extract_products(soup):
    """Extract all products with their category, prices, and discounts."""
    products = []
    seen_ids = set()

    # Each category section
    sections = soup.select(".shop_list_wrapper")
    for section in sections:
        # Category name
        h2 = section.select_one("h2")
        category = h2.get_text(strip=True) if h2 else "Sin categoría"

        # Each product item
        items = section.select(".shop_item")
        for item in items:
            product = {}
            product["category"] = category

            # Product ID from data-id attribute
            data_id = item.get("data-id", "")
            product["product_id"] = data_id

            # Deduplicate (same product can appear in Promociones + another section)
            dedup_key = f"{data_id}_{category}"
            if dedup_key in seen_ids:
                continue
            seen_ids.add(dedup_key)

            # Name
            title_el = item.select_one(".title")
            product["name"] = title_el.get_text(strip=True) if title_el else None

            # Description
            desc_el = item.select_one(".desc")
            product["description"] = desc_el.get_text(strip=True) if desc_el else None

            # Prices
            price_el = item.select_one(".item-price")
            if price_el:
                price_text = price_el.get_text(strip=True)

                # Check for discounted price structure
                current = item.select_one(".item-price .price")
                crossed = item.select_one(".item-price .crossed-price")

                if current and crossed:
                    product["current_price"] = parse_price(current.get_text())
                    product["original_price"] = parse_price(crossed.get_text())
                else:
                    product["current_price"] = parse_price(price_text)
                    product["original_price"] = None

            # Discount text
            tips_el = item.select_one(".tips")
            if tips_el:
                discount_text = tips_el.get_text(strip=True)
                product["discount"] = parse_discount(discount_text)
            else:
                product["discount"] = None

            # Calculate discount % if we have both prices
            if product.get("original_price") and product.get("current_price"):
                savings = product["original_price"] - product["current_price"]
                pct = (savings / product["original_price"]) * 100
                product["discount_pct"] = round(pct, 1)
            else:
                product["discount_pct"] = None

            # Availability — some items show "Listo a la(s) 12:00PM-11:45PM"
            hide_el = item.select_one(".item-hide")
            if hide_el:
                product["available_now"] = False
                product["available_hours"] = hide_el.get_text(strip=True)
            else:
                product["available_now"] = True
                product["available_hours"] = None

            # Image URL
            img_el = item.select_one("dd img")
            if img_el:
                product["image_url"] = img_el.get("src") or img_el.get("data-src")
            else:
                product["image_url"] = None

            products.append(product)

    return products


def main():
    # Parse arguments
    html_path = sys.argv[1] if len(sys.argv) > 1 else "case_2_competitive/data_raw/didi_test.html"
    output_flag = "--output" in sys.argv
    if output_flag:
        idx = sys.argv.index("--output")
        output_path = sys.argv[idx + 1]
    else:
        output_path = None

    # Read HTML
    path = Path(html_path)
    if not path.exists():
        print(f"ERROR: File not found: {html_path}")
        sys.exit(1)

    html = path.read_text(encoding="utf-8", errors="replace")
    soup = BeautifulSoup(html, "html.parser")

    # Extract store info
    store = extract_store_info(soup)
    print("=" * 70)
    print("STORE INFO")
    print("=" * 70)
    for k, v in store.items():
        print(f"  {k}: {v}")

    # Extract products
    products = extract_products(soup)
    print(f"\n{'=' * 70}")
    print(f"PRODUCTS EXTRACTED: {len(products)}")
    print("=" * 70)

    # Summary by category
    cats = {}
    for p in products:
        cat = p["category"]
        cats[cat] = cats.get(cat, 0) + 1
    print("\nCategories:")
    for cat, count in cats.items():
        print(f"  {cat}: {count} items")

    # Print sample products
    print(f"\n{'=' * 70}")
    print("SAMPLE PRODUCTS (first 5)")
    print("=" * 70)
    for p in products[:5]:
        print(f"\n  [{p['category']}] {p['name']}")
        print(f"    Price: MX${p['current_price']}", end="")
        if p.get("original_price"):
            print(f" (was MX${p['original_price']}, {p.get('discount', '')})", end="")
        print()
        if p.get("description"):
            print(f"    Desc: {p['description'][:80]}")
        if not p.get("available_now"):
            print(f"    Available: {p['available_hours']}")

    # Build combined output for CSV/JSON
    scrape_meta = {
        "platform": "didi_food",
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
        # Flatten store_promotions to string
        row["store_promotions"] = "; ".join(store.get("store_promotions", []))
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
        print(f"\nCSV written: {output_path} ({len(rows)} rows)")

    # Also write JSON
    json_path = str(Path(output_path).with_suffix(".json"))
    with open(json_path, "w", encoding="utf-8") as f:
        json.dump({
            "meta": scrape_meta,
            "store": store,
            "products": products,
        }, f, ensure_ascii=False, indent=2)
    print(f"JSON written: {json_path}")

    return rows


if __name__ == "__main__":
    main()
