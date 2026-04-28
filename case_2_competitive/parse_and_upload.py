#!/usr/bin/env python3
"""
All-in-one: Parse 3 HTML files (DiDi, Rappi, Uber Eats) and upload to Firestore.

Usage:
  export GOOGLE_APPLICATION_CREDENTIALS=/home/jlzdz/rappiai-firestore-key.json

  # Auto-lookup from ~/direcciones.json (recommended):
  python3 ~/parse_and_upload.py --num 3

  # Manual override (optional):
  python3 ~/parse_and_upload.py --num 20 --address "Reforma 222, Juarez, CDMX" --zone Juarez --type Wealthy

  # List all addresses:
  python3 ~/parse_and_upload.py --list

The script expects HTML files at ~/didi_<NUM>.html, ~/rappi_<NUM>.html, ~/uber_<NUM>.html
Address details are looked up from ~/direcciones.json by number.

Arguments:
  --num       Address number (matches the HTML file suffix, e.g. 8 for didi_8.html)
  --list      List all available addresses and exit
  --address   (optional) Override address string
  --zone      (optional) Override zone name
  --type      (optional) Override socioeconomic type
"""

import argparse
import re
import json
import csv
import sys
import os
import traceback
import logging
from pathlib import Path
from datetime import datetime, timezone

# ---------------------------------------------------------------------------
# Logging setup
# ---------------------------------------------------------------------------
logging.basicConfig(
    level=logging.DEBUG,
    format="%(asctime)s [%(levelname)s] %(message)s",
    datefmt="%H:%M:%S",
)
log = logging.getLogger("parse_upload")

# ---------------------------------------------------------------------------
# CLI arguments
# ---------------------------------------------------------------------------
parser = argparse.ArgumentParser(
    description="Parse McDonald's HTML pages from 3 platforms and upload to Firestore.",
    formatter_class=argparse.RawDescriptionHelpFormatter,
    epilog="""
Examples:
  python3 parse_and_upload.py --num 3
  python3 parse_and_upload.py --num 8
  python3 parse_and_upload.py --list
    """,
)
parser.add_argument("--num", help="Address number (suffix for HTML files, e.g. 8, 15, 20)")
parser.add_argument("--list", action="store_true", help="List all available addresses and exit")
parser.add_argument("--address", help="(optional) Override address string")
parser.add_argument("--zone", help="(optional) Override zone name")
parser.add_argument("--type", choices=["Wealthy", "Middle-class", "Low-income"],
                    help="(optional) Override socioeconomic type")

args = parser.parse_args()

# ---------------------------------------------------------------------------
# Load direcciones.json
# ---------------------------------------------------------------------------
DIRECCIONES_PATH = Path.home() / "direcciones.json"

def load_direcciones():
    if not DIRECCIONES_PATH.exists():
        log.error(f"direcciones.json not found at {DIRECCIONES_PATH}")
        sys.exit(1)
    with open(DIRECCIONES_PATH, "r", encoding="utf-8") as f:
        return json.load(f)

if args.list:
    dirs = load_direcciones()
    print(f"\n{'#':>3}  {'Dirección':<50} {'Zona':<20} {'Tipo':<15}")
    print("-" * 92)
    for num in sorted(dirs.keys(), key=lambda x: int(x)):
        d = dirs[num]
        print(f"{num:>3}  {d['address']:<50} {d['zone']:<20} {d['type']:<15}")
    print()
    sys.exit(0)

if not args.num:
    parser.error("--num is required (or use --list to see available addresses)")

# Lookup address info
ADDR_NUM = args.num
if args.address and args.zone and args.type:
    ADDRESS_INFO = {
        "address": args.address,
        "address_zone": args.zone,
        "address_type": args.type,
    }
    log.info(f"Using manual override: {ADDRESS_INFO}")
else:
    dirs = load_direcciones()
    if ADDR_NUM not in dirs:
        log.error(f"Address #{ADDR_NUM} not found in direcciones.json. Use --list to see available.")
        sys.exit(1)
    d = dirs[ADDR_NUM]
    ADDRESS_INFO = {
        "address": args.address or d["address"],
        "address_zone": args.zone or d["zone"],
        "address_type": args.type or d["type"],
    }
    log.info(f"Looked up address #{ADDR_NUM}: {ADDRESS_INFO}")

# ---------------------------------------------------------------------------
# Dependencies check
# ---------------------------------------------------------------------------
try:
    from bs4 import BeautifulSoup
    log.info("beautifulsoup4 OK")
except ImportError:
    log.warning("beautifulsoup4 not found, installing...")
    import subprocess
    subprocess.check_call([sys.executable, "-m", "pip", "install", "beautifulsoup4"])
    from bs4 import BeautifulSoup
    log.info("beautifulsoup4 installed OK")

try:
    from google.cloud import firestore
    log.info("google-cloud-firestore OK")
except ImportError:
    log.warning("google-cloud-firestore not found, installing...")
    import subprocess
    subprocess.check_call([sys.executable, "-m", "pip", "install", "google-cloud-firestore"])
    from google.cloud import firestore
    log.info("google-cloud-firestore installed OK")

# ---------------------------------------------------------------------------
# Shared helpers
# ---------------------------------------------------------------------------

def parse_price(text):
    if not text:
        return None
    m = re.search(r"MX?\$?([\d,]+(?:\.\d+)?)", text.replace(",", ""))
    if m:
        return float(m.group(1))
    m = re.search(r"\$?([\d,]+(?:\.\d+)?)", text.replace(",", ""))
    if m:
        return float(m.group(1))
    return None


def parse_discount(text):
    if not text:
        return None
    m = re.search(r"(\d+%\s*OFF)", text, re.IGNORECASE)
    return m.group(1).strip() if m else None


def read_html(path):
    log.info("Reading HTML: %s (%.1f KB)", path, path.stat().st_size / 1024)
    html = path.read_text(encoding="utf-8", errors="replace")
    log.info("  HTML length: %d chars", len(html))
    return html


# ===================================================================
# DIDI FOOD PARSER
# ===================================================================

def parse_didi(html_path):
    log.info("=" * 60)
    log.info("PARSING DIDI FOOD: %s", html_path)
    log.info("=" * 60)

    path = Path(html_path)
    if not path.exists():
        log.error("File not found: %s", html_path)
        return []

    html = read_html(path)
    soup = BeautifulSoup(html, "html.parser")

    store = {}
    name_el = soup.select_one("h1.shop-name")
    store["store_name"] = name_el.get_text(strip=True) if name_el else None
    log.info("  Store name: %s", store["store_name"])

    canon = soup.select_one('link[rel="canonical"]')
    store["store_url"] = canon["href"] if canon else None
    if store["store_url"]:
        m = re.search(r"/store/(\d+)/", store["store_url"])
        store["store_id"] = m.group(1) if m else None
    else:
        store["store_id"] = None

    rating_lines = soup.select(".shop-rating .rich-text-line")
    store["price_range"] = None
    store["categories"] = None
    store["rating"] = None
    store["rating_count"] = None
    for line in rating_lines:
        text = line.get_text(strip=True)
        if re.match(r"^\$+$", text):
            store["price_range"] = text
        elif "," in text and not re.search(r"\d", text):
            store["categories"] = text
        m = re.search(r"([\d.]+)\(([\d,+]+)\)", text)
        if m:
            store["rating"] = float(m.group(1))
            store["rating_count"] = m.group(2)

    store["delivery_fee"] = None
    store["delivery_fee_amount"] = None
    store["delivery_time"] = None
    service_items = soup.select(".shop-service .service-item")
    for si in service_items:
        title_el = si.select_one(".title")
        content_el = si.select_one(".content-info")
        if not title_el or not content_el:
            continue
        title_text = title_el.get_text(strip=True)
        content_text = content_el.get_text(strip=True)
        if "entrega" in title_text.lower() or "tarifa" in title_text.lower():
            store["delivery_fee"] = content_text
            store["delivery_fee_amount"] = parse_price(content_text)
        elif "min" in content_text.lower() or "repartidor" in title_text.lower():
            store["delivery_time"] = content_text

    discount_tags = soup.select(".shop-discount-wrapper .discount-tag")
    store["store_promotions"] = "; ".join(dt.get_text(strip=True) for dt in discount_tags)

    log.info("  Store info: %s", json.dumps({k: str(v) for k, v in store.items()}, ensure_ascii=False))

    products = []
    seen_ids = set()
    sections = soup.select(".shop_list_wrapper")
    log.info("  Found %d category sections", len(sections))

    for section in sections:
        h2 = section.select_one("h2")
        category = h2.get_text(strip=True) if h2 else "Sin categoría"
        items = section.select(".shop_item")
        log.debug("    Section '%s': %d items", category, len(items))

        for item in items:
            product = {"category": category}
            data_id = item.get("data-id", "")
            product["product_id"] = data_id
            dedup_key = "{}_{}".format(data_id, category)
            if dedup_key in seen_ids:
                continue
            seen_ids.add(dedup_key)

            title_el = item.select_one(".title")
            product["name"] = title_el.get_text(strip=True) if title_el else None
            desc_el = item.select_one(".desc")
            product["description"] = desc_el.get_text(strip=True) if desc_el else None

            price_el = item.select_one(".item-price")
            if price_el:
                current = item.select_one(".item-price .price")
                crossed = item.select_one(".item-price .crossed-price")
                if current and crossed:
                    product["current_price"] = parse_price(current.get_text())
                    product["original_price"] = parse_price(crossed.get_text())
                else:
                    product["current_price"] = parse_price(price_el.get_text(strip=True))
                    product["original_price"] = None
            else:
                product["current_price"] = None
                product["original_price"] = None

            tips_el = item.select_one(".tips")
            product["discount"] = parse_discount(tips_el.get_text(strip=True)) if tips_el else None

            if product.get("original_price") and product.get("current_price"):
                savings = product["original_price"] - product["current_price"]
                product["discount_pct"] = round((savings / product["original_price"]) * 100, 1)
            else:
                product["discount_pct"] = None

            hide_el = item.select_one(".item-hide")
            product["available_now"] = not bool(hide_el)
            product["available_hours"] = hide_el.get_text(strip=True) if hide_el else None

            img_el = item.select_one("dd img")
            product["image_url"] = (img_el.get("src") or img_el.get("data-src")) if img_el else None

            products.append(product)

    log.info("  DiDi products parsed: %d", len(products))

    scrape_meta = {
        "platform": "didi_food",
        "scrape_timestamp": datetime.now(timezone.utc).isoformat(),
        "source_file": path.name,
        **ADDRESS_INFO,
    }
    rows = []
    for p in products:
        row = {**scrape_meta, **store}
        row.update(p)
        rows.append(row)

    csv_path = path.with_suffix(".csv")
    if rows:
        with open(csv_path, "w", newline="", encoding="utf-8") as f:
            writer = csv.DictWriter(f, fieldnames=list(rows[0].keys()))
            writer.writeheader()
            writer.writerows(rows)
        log.info("  CSV written: %s (%d rows)", csv_path, len(rows))
    else:
        log.warning("  No rows to write for DiDi")

    return rows


# ===================================================================
# RAPPI PARSER
# ===================================================================

def parse_rappi(html_path):
    log.info("=" * 60)
    log.info("PARSING RAPPI: %s", html_path)
    log.info("=" * 60)

    path = Path(html_path)
    if not path.exists():
        log.error("File not found: %s", html_path)
        return []

    html = read_html(path)
    soup = BeautifulSoup(html, "html.parser")

    script = soup.find("script", id="__NEXT_DATA__")
    if not script or not script.string:
        log.error("No __NEXT_DATA__ found! This may not be a Rappi page.")
        all_scripts = soup.find_all("script")
        log.info("  Found %d <script> tags total", len(all_scripts))
        for i, s in enumerate(all_scripts[:10]):
            sid = s.get("id", "no-id")
            stype = s.get("type", "no-type")
            slen = len(s.string) if s.string else 0
            log.info("    Script #%d: id=%s type=%s len=%d", i, sid, stype, slen)
        return []

    log.info("  __NEXT_DATA__ found, length: %d chars", len(script.string))

    try:
        next_data = json.loads(script.string)
    except json.JSONDecodeError as e:
        log.error("Failed to parse __NEXT_DATA__ JSON: %s", e)
        return []

    page_props = next_data.get("props", {}).get("pageProps", {})
    fallback = page_props.get("fallback", {})

    if not fallback:
        log.error("No fallback data in __NEXT_DATA__. Keys in pageProps: %s", list(page_props.keys()))
        log.debug("pageProps dump: %s", json.dumps(page_props, ensure_ascii=False)[:2000])
        return []

    log.info("  Fallback keys: %s", list(fallback.keys())[:3])
    store_data = list(fallback.values())[0]
    log.info("  Store data type: %s, keys: %s", type(store_data).__name__,
             list(store_data.keys())[:15] if isinstance(store_data, dict) else "N/A")

    # Rappi sometimes wraps store_data in a list — unwrap it
    if isinstance(store_data, list):
        store_data = next((item for item in store_data if isinstance(item, dict) and item.get("name")), None)
        if store_data is None:
            log.error("  store_data is a list but no dict with 'name' found inside. Content: %s",
                      str(store_data)[:500])
            return []
        log.info("  Unwrapped store_data from list. Keys: %s", list(store_data.keys())[:15])

    store = {}
    store["store_name"] = store_data.get("name")
    store["store_id"] = str(store_data.get("id", ""))
    store["store_url"] = None
    cats = store_data.get("categories", "")
    if isinstance(cats, list):
        store["categories"] = ", ".join(str(c) for c in cats)
    else:
        store["categories"] = str(cats).replace(" · ", ", ") if cats else ""
    store["price_range"] = None
    store["rating"] = store_data.get("rating")
    store["rating_count"] = None
    eta = store_data.get("eta")
    if isinstance(eta, dict):
        store["delivery_time"] = "{}-{} min".format(eta.get("min", ""), eta.get("max", ""))
    elif eta:
        store["delivery_time"] = str(eta)
    else:
        store["delivery_time"] = None
    delivery_price = store_data.get("deliveryPrice", 0)
    if delivery_price and delivery_price > 0:
        store["delivery_fee"] = "MX${}".format(delivery_price)
        store["delivery_fee_amount"] = float(delivery_price)
    else:
        store["delivery_fee"] = "Gratis"
        store["delivery_fee_amount"] = 0.0
    promo = store_data.get("promotionMessage", "")
    store["store_promotions"] = promo if promo else ""

    for jl in soup.find_all("script", type="application/ld+json"):
        if not jl.string or "Restaurant" not in jl.string:
            continue
        try:
            data = json.loads(jl.string)
            agg = data.get("aggregateRating", {})
            if agg and agg.get("reviewCount"):
                store["rating_count"] = str(agg["reviewCount"])
        except (json.JSONDecodeError, AttributeError):
            pass

    canon = soup.select_one('link[rel="canonical"]')
    if canon:
        store["store_url"] = canon.get("href")

    log.info("  Store: %s (id=%s, rating=%s)", store["store_name"], store["store_id"], store["rating"])

    products = []
    corridors = store_data.get("corridors", [])
    log.info("  Found %d corridors", len(corridors))

    for corridor in corridors:
        category = corridor.get("name", "Sin categoría")
        items = corridor.get("products", [])
        log.debug("    Corridor '%s': %d products", category, len(items))

        for item in items:
            product = {"category": category}
            product["product_id"] = str(item.get("id", ""))
            product["name"] = item.get("name")
            product["description"] = item.get("description")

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

            product["available_now"] = bool(item.get("isAvailable", True))
            product["available_hours"] = None

            img = item.get("image", "")
            if img:
                product["image_url"] = img if img.startswith("http") else "https://images.rappi.com.mx/products/" + img
            else:
                product["image_url"] = None

            products.append(product)

    log.info("  Rappi products parsed: %d", len(products))

    scrape_meta = {
        "platform": "rappi",
        "scrape_timestamp": datetime.now(timezone.utc).isoformat(),
        "source_file": path.name,
        **ADDRESS_INFO,
    }
    rows = []
    for p in products:
        row = {**scrape_meta, **store}
        row.update(p)
        rows.append(row)

    csv_path = path.with_suffix(".csv")
    if rows:
        with open(csv_path, "w", newline="", encoding="utf-8") as f:
            writer = csv.DictWriter(f, fieldnames=list(rows[0].keys()))
            writer.writeheader()
            writer.writerows(rows)
        log.info("  CSV written: %s (%d rows)", csv_path, len(rows))
    else:
        log.warning("  No rows to write for Rappi")

    return rows


# ===================================================================
# UBER EATS PARSER
# ===================================================================

def parse_ubereats(html_path):
    log.info("=" * 60)
    log.info("PARSING UBER EATS: %s", html_path)
    log.info("=" * 60)

    path = Path(html_path)
    if not path.exists():
        log.error("File not found: %s", html_path)
        return []

    html = read_html(path)
    soup = BeautifulSoup(html, "html.parser")

    store = {
        "store_name": None, "store_url": None, "store_id": None,
        "price_range": None, "categories": None, "rating": None,
        "rating_count": None, "store_address": None, "delivery_time": None,
        "delivery_fee": None, "delivery_fee_amount": None, "store_promotions": "",
    }

    for jl in soup.find_all("script", type="application/ld+json"):
        if not jl.string or "Restaurant" not in jl.string:
            continue
        try:
            rd = json.loads(jl.string)
            if rd.get("@type") != "Restaurant":
                continue
            store["store_name"] = rd.get("name")
            store["store_url"] = rd.get("@id")
            if store["store_url"]:
                m = re.search(r"/store/[^/]+/([A-Za-z0-9_-]+)", store["store_url"])
                store["store_id"] = m.group(1) if m else None
            store["price_range"] = rd.get("priceRange")
            cuisine = rd.get("servesCuisine", [])
            store["categories"] = ", ".join(cuisine) if isinstance(cuisine, list) else str(cuisine)
            agg = rd.get("aggregateRating", {})
            store["rating"] = agg.get("ratingValue")
            store["rating_count"] = str(agg.get("reviewCount", "")) if agg.get("reviewCount") else None
            addr = rd.get("address", {})
            store["store_address"] = addr.get("streetAddress", "")
            break
        except (json.JSONDecodeError, AttributeError) as e:
            log.warning("  JSON-LD parse error: %s", e)

    if not store["store_name"]:
        og_title = soup.find("meta", property="og:title")
        if og_title:
            store["store_name"] = og_title.get("content", "").split(" Men")[0]
        og_url = soup.find("meta", property="og:url")
        if og_url:
            store["store_url"] = og_url.get("content")

    log.info("  Store: %s (id=%s, rating=%s)", store["store_name"], store["store_id"], store["rating"])

    products = []
    seen_uuids = set()
    sections = soup.find_all(attrs={"data-testid": "store-catalog-section-vertical-grid"})
    log.info("  Found %d catalog sections", len(sections))

    if len(sections) == 0:
        log.warning("  No catalog sections found! Checking page structure...")
        log.info("  Title tag: %s", soup.title.string if soup.title else "NONE")
        all_testids = soup.find_all(attrs={"data-testid": True})
        testid_counts = {}
        for el in all_testids:
            tid = el.get("data-testid", "")
            testid_counts[tid] = testid_counts.get(tid, 0) + 1
        log.info("  data-testid values found: %s", dict(sorted(testid_counts.items(), key=lambda x: -x[1])[:20]))

    for section in sections:
        header = section.find("h3") or section.find("h2")
        category = header.get_text(strip=True) if header else "Sin categoría"
        items = section.find_all(attrs={"data-testid": re.compile(r"^store-item-")})
        log.debug("    Section '%s': %d items", category, len(items))

        for item in items:
            testid = item.get("data-testid", "")
            uuid = testid.replace("store-item-", "")
            dedup_key = "{}_{}".format(uuid, category)
            if dedup_key in seen_uuids:
                continue
            seen_uuids.add(dedup_key)

            product = {"category": category, "product_id": uuid}
            product["name"] = None
            product["description"] = None
            product["current_price"] = None
            product["original_price"] = None
            product["discount"] = None
            product["discount_pct"] = None
            product["item_rating"] = None
            product["item_rating_count"] = None

            spans = item.find_all("span")
            texts = [s.get_text(strip=True) for s in spans if s.get_text(strip=True)]

            price_count = 0
            for text in texts:
                if text == "\u2022" or text == ".":
                    continue
                if re.match(r"^(?:MX)?\$[\d,.]+$", text):
                    price_val = parse_price(text)
                    if price_count == 0:
                        product["current_price"] = price_val
                    elif price_count == 1:
                        product["original_price"] = price_val
                    price_count += 1
                    continue
                dm = re.match(r"^-?\s*(\d+)%\s*(?:off|OFF)?$", text.strip())
                if dm:
                    if not product["discount"]:
                        product["discount"] = "{}% OFF".format(dm.group(1))
                        product["discount_pct"] = float(dm.group(1))
                    continue
                rm = re.match(r"^(\d+)%\s*\((\d+)\)$", text.replace("\xa0", " "))
                if rm:
                    product["item_rating"] = float(rm.group(1))
                    product["item_rating_count"] = rm.group(2)
                    continue
                if text.startswith("#") and "favorito" in text.lower():
                    continue
                if not product["name"]:
                    product["name"] = text
                    continue
                if not product["description"] and len(text) > 15:
                    product["description"] = text
                    continue

            # Derive discount_pct from prices if not captured from badge
            if (product.get("original_price") and product.get("current_price")
                    and not product.get("discount_pct")):
                savings = product["original_price"] - product["current_price"]
                product["discount_pct"] = round((savings / product["original_price"]) * 100, 1)

            product["available_now"] = True
            product["available_hours"] = None
            imgs = item.find_all("img")
            product["image_url"] = imgs[0].get("src") if imgs else None

            products.append(product)

    log.info("  Uber Eats products parsed: %d", len(products))

    scrape_meta = {
        "platform": "uber_eats",
        "scrape_timestamp": datetime.now(timezone.utc).isoformat(),
        "source_file": path.name,
        **ADDRESS_INFO,
    }
    rows = []
    for p in products:
        row = {**scrape_meta, **store}
        row.update(p)
        rows.append(row)

    csv_path = path.with_suffix(".csv")
    if rows:
        with open(csv_path, "w", newline="", encoding="utf-8") as f:
            writer = csv.DictWriter(f, fieldnames=list(rows[0].keys()))
            writer.writeheader()
            writer.writerows(rows)
        log.info("  CSV written: %s (%d rows)", csv_path, len(rows))
    else:
        log.warning("  No rows to write for Uber Eats")

    return rows


# ===================================================================
# FIRESTORE UPLOAD
# ===================================================================

def upload_to_firestore(all_rows, project_id="rappiai"):
    log.info("=" * 60)
    log.info("UPLOADING TO FIRESTORE (project=%s)", project_id)
    log.info("=" * 60)

    creds_path = os.environ.get("GOOGLE_APPLICATION_CREDENTIALS", "")
    log.info("  GOOGLE_APPLICATION_CREDENTIALS = %s", creds_path)
    if creds_path and os.path.exists(creds_path):
        log.info("  Credentials file exists: %.1f KB", os.path.getsize(creds_path) / 1024)
    elif creds_path:
        log.error("  Credentials file NOT FOUND at: %s", creds_path)
    else:
        log.warning("  GOOGLE_APPLICATION_CREDENTIALS not set, will try default credentials")

    try:
        db = firestore.Client(project=project_id)
        log.info("  Firestore client created OK")
    except Exception as e:
        log.error("  Failed to create Firestore client: %s", e)
        log.error("  Traceback: %s", traceback.format_exc())
        return 0

    COLLECTION = "competitive_products"
    COLLECTION_TS = "competitive_products_ts"
    upload_time = datetime.now(timezone.utc).isoformat()
    ts_suffix = datetime.now(timezone.utc).strftime("%Y%m%d_%H%M")
    total_uploaded = 0
    platform_stats = {}

    by_platform = {}
    for row in all_rows:
        p = row.get("platform", "unknown")
        by_platform.setdefault(p, []).append(row)

    for platform, rows in by_platform.items():
        log.info("  Uploading %d rows for platform: %s", len(rows), platform)

        batch = db.batch()
        batch_count = 0

        for i, row in enumerate(rows):
            prod_id = row.get("product_id", str(i))
            category = (row.get("category") or "unknown").replace("/", "_")[:30]
            zone = row.get("address_zone", "unknown").replace(" ", "")
            doc_id = "{}_{}_{}_{}".format(
                platform, zone, prod_id,
                category.replace(" ", "_")[:20],
            )

            row["_uploaded_at"] = upload_time
            row["_source_file"] = row.get("source_file", "")

            for key in ["current_price", "original_price", "discount_pct",
                        "delivery_fee_amount", "rating", "item_rating"]:
                if key in row and row[key] is not None:
                    try:
                        row[key] = float(row[key])
                    except (ValueError, TypeError):
                        pass

            for key in ["available_now"]:
                if key in row:
                    row[key] = bool(row[key])

            for key in list(row.keys()):
                if row[key] == "" or row[key] == "None":
                    row[key] = None

            # Time-series doc ID includes timestamp
            ts_doc_id = "{}_{}_{}_{}_{}".format(
                platform, zone, prod_id,
                category.replace(" ", "_")[:20],
                ts_suffix,
            )

            try:
                doc_ref = db.collection(COLLECTION).document(doc_id)
                batch.set(doc_ref, row)
                batch_count += 1
            except Exception as e:
                log.error("  Error adding doc %s: %s", doc_id, e)

            try:
                ts_ref = db.collection(COLLECTION_TS).document(ts_doc_id)
                batch.set(ts_ref, row)
                batch_count += 1
            except Exception as e:
                log.error("  Error adding ts doc %s: %s", ts_doc_id, e)

            if batch_count >= 400:
                try:
                    batch.commit()
                    log.info("    Committed batch of %d docs", batch_count)
                except Exception as e:
                    log.error("    Batch commit failed: %s", e)
                    log.error("    Traceback: %s", traceback.format_exc())
                batch = db.batch()
                batch_count = 0

        if batch_count > 0:
            try:
                batch.commit()
                log.info("    Committed final batch of %d docs", batch_count)
            except Exception as e:
                log.error("    Final batch commit failed: %s", e)
                log.error("    Traceback: %s", traceback.format_exc())

        total_uploaded += len(rows)
        platform_stats[platform] = len(rows)

    # Update metadata doc (latest snapshot)
    meta_key = "address{}_scrape".format(ADDR_NUM)
    try:
        meta_doc = {
            "last_upload": upload_time,
            "total_products": total_uploaded,
            "platforms": platform_stats,
            **ADDRESS_INFO,
        }
        db.collection("competitive_meta").document(meta_key).set(meta_doc)
        log.info("  Meta doc written: competitive_meta/%s", meta_key)
    except Exception as e:
        log.error("  Failed to write meta doc: %s", e)

    # Time-series metadata (append-only)
    ts_meta_key = "address{}_{}_scrape".format(ADDR_NUM, ts_suffix)
    try:
        ts_meta_doc = {
            "upload_time": upload_time,
            "total_products": total_uploaded,
            "platforms": platform_stats,
            "scrape_batch": ts_suffix,
            **ADDRESS_INFO,
        }
        db.collection("competitive_meta_ts").document(ts_meta_key).set(ts_meta_doc)
        log.info("  TS Meta doc written: competitive_meta_ts/%s", ts_meta_key)
    except Exception as e:
        log.error("  Failed to write TS meta doc: %s", e)

    log.info("  Total uploaded: %d docs", total_uploaded)
    return total_uploaded


# ===================================================================
# MAIN
# ===================================================================

def main():
    log.info("=" * 60)
    log.info("PARSE & UPLOAD — Address #%s: %s (%s)", ADDR_NUM, ADDRESS_INFO["address"], ADDRESS_INFO["address_zone"])
    log.info("=" * 60)
    log.info("Python: %s", sys.version)
    log.info("CWD: %s", os.getcwd())

    home = Path.home()
    html_files = {
        "didi": home / "didi_{}.html".format(ADDR_NUM),
        "rappi": home / "rappi_{}.html".format(ADDR_NUM),
        "uber": home / "uber_{}.html".format(ADDR_NUM),
    }

    for name, path in html_files.items():
        if path.exists():
            log.info("  Found: %s (%.1f KB)", path, path.stat().st_size / 1024)
        else:
            log.warning("  MISSING: %s", path)

    all_rows = []

    for name, path in html_files.items():
        if not path.exists():
            log.warning("Skipping %s (file not found)", name)
            continue

        try:
            if name == "didi":
                rows = parse_didi(str(path))
            elif name == "rappi":
                rows = parse_rappi(str(path))
            elif name == "uber":
                rows = parse_ubereats(str(path))
            else:
                rows = []

            log.info("  %s: %d rows parsed", name, len(rows))
            all_rows.extend(rows)

        except Exception as e:
            log.error("FAILED to parse %s: %s", name, e)
            log.error("Traceback:\n%s", traceback.format_exc())

    log.info("")
    log.info("=" * 60)
    log.info("TOTAL ROWS PARSED: %d", len(all_rows))
    log.info("=" * 60)

    if not all_rows:
        log.error("No data parsed! Nothing to upload.")
        sys.exit(1)

    for platform in set(r.get("platform") for r in all_rows):
        count = sum(1 for r in all_rows if r.get("platform") == platform)
        with_price = sum(1 for r in all_rows if r.get("platform") == platform and r.get("current_price"))
        with_disc = sum(1 for r in all_rows if r.get("platform") == platform and r.get("discount"))
        log.info("  %s: %d products (%d with price, %d with discount)", platform, count, with_price, with_disc)

    try:
        uploaded = upload_to_firestore(all_rows)
        log.info("")
        log.info("=" * 60)
        log.info("DONE! %d documents uploaded to Firestore", uploaded)
        log.info("=" * 60)
    except Exception as e:
        log.error("UPLOAD FAILED: %s", e)
        log.error("Traceback:\n%s", traceback.format_exc())
        sys.exit(1)


if __name__ == "__main__":
    main()
