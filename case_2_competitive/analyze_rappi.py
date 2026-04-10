"""Quick analysis of rappi_test.html structure — Phase 4: full dump."""
import re
import json
from bs4 import BeautifulSoup

html = open('case_2_competitive/data_raw/rappi_test.html', encoding='utf-8', errors='replace').read()
soup = BeautifulSoup(html, 'html.parser')

script = soup.find('script', id='__NEXT_DATA__')
data = json.loads(script.string)
pp = data['props']['pageProps']
fallback = pp.get('fallback', {})
store = list(fallback.values())[0]

print("=== STORE METADATA ===")
for k in ['id', 'cityId', 'brandId', 'brandName', 'name', 'status', 'address',
           'storeType', 'deliveryPrice', 'deliveryPriceStyle', 'eta',
           'isCurrentlyAvailable', 'isOpenToday', 'logo', 'rating',
           'partnerType', 'promotionMessage']:
    print(f"  {k}: {store.get(k)}")

cats = store.get('categories', [])
print(f"\ncategories ({len(cats)}):", cats)

print("\n=== CORRIDORS ===")
corridors = store.get('corridors', [])
total = 0
for c in corridors:
    prods = c.get('products', [])
    total += len(prods)
    print(f"\n  {c.get('name')} ({len(prods)} products):")
    for p in prods[:2]:
        print(f"    [{p.get('id')}] {p.get('name')}")
        print(f"      price={p.get('price')} realPrice={p.get('realPrice')} discount={p.get('discountInPercent')} discountText={p.get('discountText')}")
        print(f"      available={p.get('isAvailable')} popular={p.get('isPopular')} toppings={p.get('hasToppings')}")
        print(f"      desc={str(p.get('description', ''))[:80]}")

print(f"\nTotal products: {total}")

# Full product keys from first product
print("\n=== FULL PRODUCT SAMPLE ===")
p0 = corridors[0]['products'][0]
print(json.dumps(p0, indent=2, ensure_ascii=False))

# Check for any discounts
print("\n=== PRODUCTS WITH DISCOUNTS ===")
for c in corridors:
    for p in c.get('products', []):
        if p.get('discountInPercent') or p.get('discountText') or (p.get('realPrice') and p.get('realPrice') != p.get('price')):
            print(f"  {p['name']}: price={p['price']} real={p.get('realPrice')} disc%={p.get('discountInPercent')} text={p.get('discountText')}")



