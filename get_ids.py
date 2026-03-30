import urllib.request
import re

def get_id(query):
    try:
        url = f"https://unsplash.com/s/photos/{query}"
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        html = urllib.request.urlopen(req).read().decode('utf-8')
        # Find something like https://images.unsplash.com/photo-xxxxxxx
        matches = re.findall(r'https://images\.unsplash\.com/photo-([a-zA-Z0-9-]+)\?', html)
        if matches:
            return matches[0]
    except Exception as e:
        pass
    return None

queries = ['sri-lanka', 'kazakhstan', 'singapore', 'cambodia', 'myanmar', 'brunei', 'taiwan', 'macau', 'hong-kong']
for q in queries:
    print(f"{q}: {get_id(q)}")

