"""Quick analysis of uber_test.html — Phase 3: decode \\u0022 JSON."""
import re
import json
from bs4 import BeautifulSoup

html = open('case_2_competitive/data_raw/uber_test.html', encoding='utf-8', errors='replace').read()
soup = BeautifulSoup(html, 'html.parser')


def extract_script_json(html, script_id):
    """Extract and decode Uber's \\u0022-encoded JSON from a script tag."""
    pattern = r'id="' + re.escape(script_id) + r'"[^>]*>(.*?)</script>'
    m = re.search(pattern, html, re.DOTALL)
    if not m:
        return None
    raw = m.group(1).strip()
    if not raw:
        return None
    # Debug: show problematic area
    decoded = raw.replace('\\u0022', '"').replace('\\u0027', "'")
    try:
        return json.loads(decoded)
    except json.JSONDecodeError as e:
        print(f"  JSON error at pos {e.pos}: {e.msg}")
        print(f"  Context: ...{decoded[max(0,e.pos-80):e.pos]}<<<HERE>>>{decoded[e.pos:e.pos+80]}...")
        return None


# 1. __REACT_QUERY_STATE__
print("=== __REACT_QUERY_STATE__ ===")
rqs = extract_script_json(html, '__REACT_QUERY_STATE__')
if rqs:
    queries = rqs.get('queries', [])
    print(f"queries: {len(queries)}")
    for i, q in enumerate(queries):
        qk = q.get('queryKey', '')
        d = q.get('state', {}).get('data', {})
        print(f"\n  [{i}] queryKey: {str(qk)[:120]}")
        if isinstance(d, dict):
            keys = list(d.keys())
            print(f"      data keys ({len(keys)}): {keys[:15]}")
            for k in keys:
                val = d[k]
                if isinstance(val, dict) and len(val) > 2:
                    print(f"      {k}: dict({len(val)}) {list(val.keys())[:5]}")
                elif isinstance(val, list) and val:
                    print(f"      {k}: list({len(val)})")
                    if isinstance(val[0], dict):
                        print(f"        [0] keys: {list(val[0].keys())[:10]}")

# 2. __REDUX_STATE__
print("\n=== __REDUX_STATE__ ===")
redux = extract_script_json(html, '__REDUX_STATE__')
if redux:
    print(f"Top keys: {list(redux.keys())[:15]}")
    for k, v in redux.items():
        if isinstance(v, dict):
            sub = list(v.keys())[:8]
            print(f"  {k}: dict {sub}")
            for sk, sv in v.items():
                if isinstance(sv, dict) and len(sv) > 3:
                    print(f"    {sk}: dict({len(sv)}) {list(sv.keys())[:6]}")
                elif isinstance(sv, list) and sv:
                    print(f"    {sk}: list({len(sv)})")

# 3. __CONFIG__ interesting keys
print("\n=== __CONFIG__ ===")
conf = extract_script_json(html, '__CONFIG__')
if conf:
    print(f"Top keys ({len(conf)}): {list(conf.keys())[:20]}")
    for k in conf:
        if any(w in k.lower() for w in ['store', 'catalog', 'menu', 'item', 'product', 'restaurant', 'eater']):
            val = conf[k]
            if isinstance(val, dict):
                print(f"  {k}: dict({len(val)}) {list(val.keys())[:8]}")
            elif isinstance(val, list):
                print(f"  {k}: list({len(val)})")
            else:
                print(f"  {k}: {str(val)[:80]}")

# 4. Check DOM for product cards with images
print("\n=== DOM PRODUCT ELEMENTS ===")
# Uber uses data-testid attributes heavily
for attr in ['data-testid']:
    els = soup.find_all(attrs={attr: True})
    testids = {}
    for el in els:
        tid = el.get(attr)
        testids[tid] = testids.get(tid, 0) + 1
    # Show product-related testids
    for tid, cnt in sorted(testids.items()):
        if any(w in tid.lower() for w in ['item', 'product', 'menu', 'store', 'price', 'section', 'card', 'rich-text']):
            print(f"  {tid}: {cnt} occurrences")

# Look at store-item elements
print("\n=== STORE ITEMS (first 3) ===")
items = soup.find_all(attrs={'data-testid': re.compile(r'store-item', re.I)})
if not items:
    items = soup.find_all('li', attrs={'data-testid': True})
    if not items:
        # Try aria-label with product names
        items = soup.find_all('a', href=re.compile(r'/store/.*?/item/'))
print(f"Found {len(items)} item-like elements")
for item in items[:3]:
    print(f"\n  tag={item.name} testid={item.get('data-testid', '')} class={item.get('class', '')}")
    # Get text content
    text = item.get_text(' | ', strip=True)[:200]
    print(f"  text: {text}")
    # Get images
    imgs = item.find_all('img')
    for img in imgs[:2]:
        src = img.get('src', '') or img.get('data-src', '')
        alt = img.get('alt', '')
        print(f"  img: alt={alt} src={src[:100]}")
    # Get links
    links = item.find_all('a', href=True)
    for lk in links[:2]:
        print(f"  link: {lk['href'][:100]}")

# Try a broader search for item links
print("\n=== ITEM LINKS ===")
item_links = soup.find_all('a', href=re.compile(r'/item/'))
print(f"Found {len(item_links)} /item/ links")
for lk in item_links[:5]:
    text = lk.get_text(strip=True)[:60]
    print(f"  {text} -> {lk['href'][:100]}")
