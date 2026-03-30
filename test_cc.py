import urllib.request

urls = [
    "https://www.uni.cards/images/nxwave/nxwave_hero_card.png",
    "https://www.uni.cards/images/cards/uni_pay_1_3.png",
    "https://scapia.cards/images/hero_card.png",
    "https://scapia.cards/assets/images/hero_card.png",
    "https://www.goniyo.com/wp-content/uploads/2023/10/global-card.png",
    "https://www.goniyo.com/wp-content/uploads/2021/08/niyo-global-card.png",
    "https://www.ixigo.com/offers/wp-content/uploads/2023/10/ixigo_au_card.png",
    "https://www.ixigo.com/offers/wp-content/uploads/2023/05/Credit-Card.png"
]

for url in urls:
    try:
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        res = urllib.request.urlopen(req)
        print(f"SUCCESS: {url}")
    except Exception as e:
        pass
