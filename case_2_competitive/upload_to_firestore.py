"""
Upload parsed CSV data to Firestore.
Usage: python upload_to_firestore.py [--project rappiai]

Reads all *_test.csv / *_polanco.csv files from case_2_competitive/data_raw/
and uploads them to Firestore collection 'competitive_products'.

Each row becomes a document. A metadata document is also created in
'competitive_meta' with scrape summary info.
"""

import csv
import sys
import os
import json
from pathlib import Path
from datetime import datetime, timezone

try:
    from google.cloud import firestore
except ImportError:
    print("Installing google-cloud-firestore...")
    import subprocess
    subprocess.check_call([sys.executable, "-m", "pip", "install", "google-cloud-firestore"])
    from google.cloud import firestore


COLLECTION_PRODUCTS = "competitive_products"
COLLECTION_META = "competitive_meta"

# CSV files to upload with their platform identifiers
CSV_FILES = {
    "didi_mcdonalds_polanco.csv": "didi_food",
    "didi_test.csv": "didi_food",
    "rappi_test.csv": "rappi",
    "uber_test.csv": "uber_eats",
}


def read_csv_rows(csv_path):
    """Read CSV and return list of dicts with type coercion."""
    rows = []
    with open(csv_path, encoding="utf-8") as f:
        reader = csv.DictReader(f)
        for row in reader:
            # Coerce numeric fields
            for key in ["current_price", "original_price", "discount_pct",
                        "delivery_fee_amount", "rating", "item_rating"]:
                if key in row and row[key]:
                    try:
                        row[key] = float(row[key])
                    except (ValueError, TypeError):
                        pass

            # Coerce boolean fields
            for key in ["available_now"]:
                if key in row:
                    row[key] = row[key] in ("True", "true", "1", True)

            # Null out empty strings
            for key in row:
                if row[key] == "" or row[key] == "None":
                    row[key] = None

            rows.append(row)
    return rows


def upload_data(project_id):
    """Upload all CSV files to Firestore."""
    db = firestore.Client(project=project_id)

    data_dir = Path("case_2_competitive/data_raw")
    upload_time = datetime.now(timezone.utc).isoformat()

    total_uploaded = 0
    platform_stats = {}

    for csv_name, platform in CSV_FILES.items():
        csv_path = data_dir / csv_name
        if not csv_path.exists():
            print("  SKIP: {} (not found)".format(csv_name))
            continue

        rows = read_csv_rows(csv_path)
        if not rows:
            print("  SKIP: {} (empty)".format(csv_name))
            continue

        print("  Uploading {} — {} rows...".format(csv_name, len(rows)))

        # Use batch writes (max 500 per batch)
        batch = db.batch()
        batch_count = 0

        for i, row in enumerate(rows):
            # Document ID: platform_productId_category (deterministic for upserts)
            prod_id = row.get("product_id", str(i))
            category = (row.get("category") or "unknown").replace("/", "_")[:30]
            doc_id = "{}_{}_{}_{}".format(
                platform,
                row.get("address_zone", "unknown").replace(" ", ""),
                prod_id,
                category.replace(" ", "_")[:20],
            )

            # Add upload metadata
            row["_uploaded_at"] = upload_time
            row["_source_csv"] = csv_name

            doc_ref = db.collection(COLLECTION_PRODUCTS).document(doc_id)
            batch.set(doc_ref, row)
            batch_count += 1

            # Commit every 450 docs (stay under 500 limit)
            if batch_count >= 450:
                batch.commit()
                batch = db.batch()
                batch_count = 0

        # Commit remaining
        if batch_count > 0:
            batch.commit()

        total_uploaded += len(rows)
        platform_stats[platform] = platform_stats.get(platform, 0) + len(rows)
        print("    OK: {} docs written".format(len(rows)))

    # Write metadata summary
    meta_doc = {
        "last_upload": upload_time,
        "total_products": total_uploaded,
        "platforms": platform_stats,
        "address": "Av. Presidente Masaryk 61, Polanco, CDMX",
        "address_zone": "Polanco",
        "address_type": "Wealthy",
        "csv_files": list(CSV_FILES.keys()),
    }
    db.collection(COLLECTION_META).document("latest_scrape").set(meta_doc)
    print("\n  Meta doc written to {}/latest_scrape".format(COLLECTION_META))

    return total_uploaded


def main():
    project_id = "rappiai"
    # Allow override via --project flag
    if "--project" in sys.argv:
        idx = sys.argv.index("--project")
        project_id = sys.argv[idx + 1]

    print("=" * 60)
    print("Uploading to Firestore — project: {}".format(project_id))
    print("=" * 60)

    total = upload_data(project_id)

    print("\n" + "=" * 60)
    print("DONE — {} total documents uploaded".format(total))
    print("=" * 60)


if __name__ == "__main__":
    main()
