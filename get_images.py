import urllib.request
import urllib.parse
import re

queries = [
    "Scapia+credit+card+png", 
    "Uni+NX+Wave+credit+card+png",
    "Niyo+Global+Equitas+card+png"
]

for q in queries:
    url = f"https://html.duckduckgo.com/html/?q={q}"
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
    try:
        html = urllib.request.urlopen(req).read().decode('utf-8')
        # We need the first external image link or the original image link
        # DuckDuckGo HTML usually doesn't have image search directly, it has web results
        src_url = re.search(r'href="([^"]+\.png)"', html, re.IGNORECASE)
        if src_url:
            print(f"FOUND for {q}: {src_url.group(1)}")
        else:
            print(f"NO PNG for {q}")
    except Exception as e:
        print(f"Error {q}: {e}")
