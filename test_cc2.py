import urllib.request
urls = [
    "https://akm-img-a-in.tosshub.com/businesstoday/images/story/202311/scapia-federal-bank-card-063901614-16x9.png",
    "https://www.livemint.com/lm-img/img/2024/02/12/1600x900/Niyo_Global_Card_1707744314811_1707744315053.png",
    "https://www.ixigo.com/offers/wp-content/uploads/2023/10/ixigo_au_card.png",
    "https://economictimes.indiatimes.com/thumb/msid-104443916,width-1200,height-900,resizemode-4,imgsize-23632/uni-nxwave-credit-card.jpg"
]

for url in urls:
    try:
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        res = urllib.request.urlopen(req)
        print(f"SUCCESS: {url}")
    except Exception as e:
        print(f"FAIL: {url} - {e}")
