document.addEventListener('DOMContentLoaded', () => {

    // ── Theme Toggle ──────────────────────────────────────
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeIcon = themeToggleBtn.querySelector('i');
    const savedTheme = localStorage.getItem('theme') || (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
    if (savedTheme === 'light') {
        document.documentElement.setAttribute('data-theme', 'light');
        themeIcon.classList.replace('ph-sun', 'ph-moon');
    }
    themeToggleBtn.addEventListener('click', () => {
        const cur = document.documentElement.getAttribute('data-theme') || 'dark';
        const next = cur === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem('theme', next);
        themeIcon.classList.replace(cur === 'dark' ? 'ph-sun' : 'ph-moon', cur === 'dark' ? 'ph-moon' : 'ph-sun');
    });

    // ── Smooth Scroll ─────────────────────────────────────
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const t = document.querySelector(this.getAttribute('href'));
            if (t) { t.scrollIntoView({ behavior: 'smooth' }); }
            document.querySelectorAll('.nav-links a').forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // ── Navbar scroll ─────────────────────────────────────
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        navbar.style.background = window.scrollY > 50 ? 'var(--navbar-scrolled)' : 'var(--navbar-bg)';
        navbar.style.boxShadow = window.scrollY > 50 ? 'var(--glass-shadow)' : 'none';
        let cur = '';
        document.querySelectorAll('section').forEach(s => {
            if (scrollY >= s.offsetTop - 200) cur = s.getAttribute('id') || '';
        });
        document.querySelectorAll('.nav-links a').forEach(l => {
            l.classList.toggle('active', cur && l.getAttribute('href') === `#${cur}`);
        });
    });

    // ── Stats hover ───────────────────────────────────────
    document.querySelectorAll('.stat-item').forEach(stat => {
        stat.addEventListener('mouseenter', () => {
            stat.style.transform = 'scale(1.05)';
            stat.style.transition = 'transform 0.3s ease';
            stat.querySelector('i').style.color = '#3b82f6';
        });
        stat.addEventListener('mouseleave', () => {
            stat.style.transform = 'scale(1)';
            stat.querySelector('i').style.color = '#8b5cf6';
        });
    });

    // ── Itinerary Data ────────────────────────────────────
    const DEST_FLAGS = {
        Vietnam:'🇻🇳', Bali:'🇮🇩', Thailand:'🇹🇭', 'Sri Lanka':'🇱🇰',
        Malaysia:'🇲🇾', Kazakhstan:'🇰🇿', Philippines:'🇵🇭', Singapore:'🇸🇬',
        Cambodia:'🇰🇭', Laos:'🇱🇦', Myanmar:'🇲🇲', Brunei:'🇧🇳',
        'Dubai':'🇦🇪', Nepal:'🇳🇵', Japan:'🇯🇵', 'South Korea':'🇰🇷',
        Taiwan:'🇹🇼', China:'🇨🇳', Russia:'🇷🇺', Georgia:'🇬🇪',
        Macau:'🇲🇴', 'Hong Kong':'🇭🇰'
    };

    // Each destination has themed day-templates. Extra days cycle through them.
    const DEST_DATA = {
        Vietnam: {
            days: [
                { title:'Ho Chi Minh City Arrival', items:[
                    {t:'02:00 PM', name:'Check-in at Bui Vien hostel', detail:'~₹600/night • Book on Hostelworld'},
                    {t:'04:00 PM', name:'Explore Bui Vien Walking Street', detail:'Free • Best neon street in Asia'},
                    {t:'07:00 PM', name:'Bún Bò Huế & Tiger Beer at local stall', detail:'~₹200 • Ask for "extra spicy"'},
                    {t:'09:00 PM', name:'Rooftop bar at Chill Skybar', detail:'~₹500 cover • Insane city views'}
                ]},
                { title:'War History & Ben Thanh Market', items:[
                    {t:'08:00 AM', name:'War Remnants Museum', detail:'₹80 entry • Unmissable, bring tissues'},
                    {t:'11:00 AM', name:'Ben Thanh Market haggling', detail:'Budget ₹500–1500 for souvenirs'},
                    {t:'01:00 PM', name:'Banh Mi 37 Nguyen Trai (Lunch)', detail:'~₹80 • Best bánh mì in HCMC'},
                    {t:'03:00 PM', name:'Mekong Delta Day Tour', detail:'~₹800 • Book via klook.com'}
                ]},
                { title:'Da Nang Transit Day', items:[
                    {t:'07:00 AM', name:'Morning flight to Da Nang', detail:'~₹1800 • VietJet or Bamboo Airways'},
                    {t:'11:00 AM', name:'My Khe Beach', detail:'Free • Rent a sunbed for ₹150'},
                    {t:'02:00 PM', name:'Banh Xeo at Thanh Huong', detail:'~₹120 • Vietnamese sizzling pancakes'},
                    {t:'05:00 PM', name:'Dragon Bridge sunset stroll', detail:'Free • Breathes fire on weekends!'}
                ]},
                { title:'Hoi An Ancient Town', items:[
                    {t:'09:00 AM', name:'Hoi An Ancient Town walking tour', detail:'₹100 entry • Lantern-lit streets'},
                    {t:'12:00 PM', name:'Cao Lau noodles at Thanh Cao Lau', detail:'~₹150 • Only authentic in Hoi An'},
                    {t:'03:00 PM', name:'Rent bicycle & explore rice paddies', detail:'₹100/day • Pure peace'},
                    {t:'07:00 PM', name:'Lantern release on Thu Bon River', detail:'~₹100 • Magical experience'}
                ]},
                { title:'Hanoi Old Quarter', items:[
                    {t:'09:00 AM', name:'Hoan Kiem Lake & Ngoc Son Temple', detail:'₹20 entry • Morning tai chi vibes'},
                    {t:'11:00 AM', name:'Train Street Cafe', detail:'₹100–200 • Book ahead for best spot'},
                    {t:'01:00 PM', name:'Bun Cha Obama Lunch', detail:'~₹300 • Where Obama ate with Bourdain'},
                    {t:'04:00 PM', name:'Rent motorbike – Old Quarter loop', detail:'₹450/day • Navigate the chaos'},
                    {t:'08:00 PM', name:'Bia Hoi Corner (Ta Hien St) beers', detail:'~₹50/beer • Cheapest beer on Earth'}
                ]},
                { title:'Ha Long Bay Cruise', items:[
                    {t:'07:30 AM', name:'Bus pickup to Ha Long Bay', detail:'~₹500 included in cruise package'},
                    {t:'12:00 PM', name:'Board overnight cruise + seafood lunch', detail:'~₹6000 all-inclusive cruise'},
                    {t:'03:00 PM', name:'Kayaking through limestone caves', detail:'Included • Surreal landscape'},
                    {t:'07:00 PM', name:'Sunset deck with free-flow drinks', detail:'~₹400 extra • Worth every rupee'}
                ]}
            ]
        },
        Bali: {
            days: [
                { title:'Canggu Arrival & Beach Clubs', items:[
                    {t:'02:00 PM', name:'Check-in at Canggu surf hostel', detail:'~₹800/night • Near Echo Beach'},
                    {t:'04:00 PM', name:'Sunset surf lesson at Batu Bolong', detail:'~₹1200 incl. board rental'},
                    {t:'07:00 PM', name:'La Brisa Beach Club for sunset', detail:'~₹1500 minimum spend • Epic vibe'},
                    {t:'09:00 PM', name:"Old Man's Bar for live music", detail:'~₹400–600 drinks'}
                ]},
                { title:'Ubud Culture Day', items:[
                    {t:'08:00 AM', name:'Tegallalang Rice Terraces at sunrise', detail:'₹50 entry • Go before 9AM to beat crowds'},
                    {t:'10:30 AM', name:'Monkey Forest Sanctuary', detail:'₹200 entry • Keep snacks hidden!'},
                    {t:'01:00 PM', name:"Lunch at Naughty Nuri's Warung", detail:'~₹500 • Famous ribs & margaritas'},
                    {t:'04:00 PM', name:'Kecak fire dance at Uluwatu Temple', detail:'₹200 entry • Sunset backdrop'}
                ]},
                { title:'Seminyak & Waterfall Hunt', items:[
                    {t:'09:00 AM', name:'Sekumpul Waterfall trek', detail:'₹800 guide fee • North Bali, 2hr drive'},
                    {t:'02:00 PM', name:'Drive to Seminyak • check out boutiques', detail:"Free • Look, don't buy"},
                    {t:'05:00 PM', name:'Ku De Ta beach bar', detail:'~₹1000 min. spend • Instagram gold'},
                    {t:'08:00 PM', name:'Warung Babi Guling Ibu Oka dinner', detail:'~₹350 • Legendary suckling pig'}
                ]},
                { title:'Mount Batur Sunrise Trek', items:[
                    {t:'02:00 AM', name:'Pre-dawn pickup from hotel', detail:'Included in trek package'},
                    {t:'04:30 AM', name:'Summit of Mt Batur at sunrise', detail:'~₹1800 incl. guide & breakfast'},
                    {t:'11:00 AM', name:'Natural hot springs', detail:'~₹400 • Well deserved soak'},
                    {t:'03:00 PM', name:'Nap & recover at beach hostel', detail:'Mandatory • You earned it'}
                ]},
                { title:'Nusa Penida Island Day', items:[
                    {t:'07:00 AM', name:'Fast boat to Nusa Penida', detail:'~₹800 return • Book on Klook'},
                    {t:'10:00 AM', name:'Kelingking Beach (T-Rex cliff)', detail:'Free • Most iconic view in Bali'},
                    {t:'01:00 PM', name:"Angel's Billabong & Broken Beach", detail:'₹50 entry • Natural infinity pools'},
                    {t:'04:00 PM', name:'Return fast boat to Bali', detail:'Sunset on the water is stunning'}
                ]},
                { title:'Uluwatu Cliffs & Farewell', items:[
                    {t:'09:00 AM', name:'Uluwatu Temple cliff walk', detail:'₹100 entry • Bring sunnies'},
                    {t:'12:00 PM', name:'Lunch at Single Fin Cafe', detail:'~₹600 • Overlooks surf break'},
                    {t:'03:00 PM', name:'Padang Padang Beach chill', detail:'₹50 entry • Great for swimming'},
                    {t:'07:00 PM', name:'Farewell dinner at Locavore', detail:'~₹2500 • Best fine dining in Bali'}
                ]}
            ]
        },
        Thailand: {
            days: [
                { title:'Bangkok Arrival', items:[
                    {t:'02:00 PM', name:'Check-in at Khaosan Road hostel', detail:'~₹600/night • Party central'},
                    {t:'04:00 PM', name:'Grand Palace & Wat Phra Kaew', detail:'₹600 entry • Mandatory first stop'},
                    {t:'07:00 PM', name:'Khaosan Road street food crawl', detail:'Budget ₹300 • Pad Thai, mango sticky rice'},
                    {t:'10:00 PM', name:'Rooftop bar at Vertigo (Banyan Tree)', detail:'~₹1500 min. • Worth it'}
                ]},
                { title:'Bangkok Temples & Markets', items:[
                    {t:'08:00 AM', name:'Wat Arun sunrise & ferry ride', detail:'₹30 entry + ₹10 ferry'},
                    {t:'10:00 AM', name:'Chatuchak Weekend Market', detail:'Free entry • Budget ₹1000 for shopping'},
                    {t:'01:00 PM', name:"Jay Fai's Michelin Street Food", detail:'~₹1500 • Book 3 days ahead'},
                    {t:'07:00 PM', name:'Asiatique Night Market cruise', detail:'Ferry ₹80 • Great vibe, cheap eats'}
                ]},
                { title:'Chiang Mai Flight & Temples', items:[
                    {t:'07:00 AM', name:'Fly Bangkok → Chiang Mai', detail:'~₹1500 • Air Asia or Thai Lion Air'},
                    {t:'12:00 PM', name:'Wat Phra That Doi Suthep hike', detail:'₹50 entry + ₹300 songthaew • 309 stairs!'},
                    {t:'04:00 PM', name:'Old City moat walk & Tha Phae Gate', detail:'Free • Sunset is magical'},
                    {t:'07:00 PM', name:"Khao Soi at Khao Soi Khun Yai", detail:"~₹150 • Chiang Mai's famous curry"}
                ]},
                { title:'Elephant Sanctuary & Night Bazaar', items:[
                    {t:'08:00 AM', name:'Elephant Nature Park half-day visit', detail:'~₹3000 • Ethical sanctuary, no riding'},
                    {t:'02:00 PM', name:'Thai cooking class', detail:'~₹1500 incl. ingredients & recipe book'},
                    {t:'06:00 PM', name:'Chiang Mai Night Bazaar', detail:'Free • Budget ₹800 for shopping'},
                    {t:'09:00 PM', name:'ZABB E LEE bar street beers', detail:'~₹200–400 • Mix with fellow backpackers'}
                ]},
                { title:'Koh Samui Beach Escape', items:[
                    {t:'08:00 AM', name:'Fly to Koh Samui', detail:'~₹2500 via Bangkok Airway'},
                    {t:'01:00 PM', name:'Chaweng Beach afternoon', detail:'Free • Rent sunbed for ₹150'},
                    {t:'04:00 PM', name:'Ang Thong National Marine Park tour', detail:'~₹1800 all-in • Insane views'},
                    {t:'08:00 PM', name:"Beach BBQ at Fisherman's Village", detail:'~₹400–700 • Fresh seafood by the sea'}
                ]}
            ]
        },
        Japan: {
            days: [
                { title:'Tokyo Arrival – Shinjuku Base', items:[
                    {t:'03:00 PM', name:'Check-in near Shinjuku Station', detail:'~₹2500/night • Get Suica card at airport'},
                    {t:'05:00 PM', name:'Shinjuku Golden Gai bar hop', detail:'~₹800 • Tiny bars, massive stories'},
                    {t:'07:00 PM', name:'Ichiran Ramen solo booth', detail:'~₹700 • Best ramen experience ever'},
                    {t:'10:00 PM', name:'Kabukicho neon walk', detail:'Free • Tokyo\'s red-light entertainment hub'}
                ]},
                { title:'Shibuya & Harajuku', items:[
                    {t:'09:00 AM', name:'Meiji Shrine morning walk', detail:'Free • Peaceful amid the chaos'},
                    {t:'11:00 AM', name:'Takeshita Street, Harajuku', detail:'Free • Cosplay central'},
                    {t:'01:00 PM', name:'Gyukatsu Motomura lunch', detail:'~₹900 • DIY beef cutlet on hot stone'},
                    {t:'04:00 PM', name:'Shibuya Scramble Crossing', detail:'Free • Cross 3000 people at once'},
                    {t:'07:00 PM', name:'Shibuya Sky rooftop observation', detail:'₹1500 entry • Best Tokyo night view'}
                ]},
                { title:'Asakusa & Akihabara', items:[
                    {t:'08:00 AM', name:'Senso-ji Temple dawn visit', detail:'Free entry • Go before 9AM for photos'},
                    {t:'10:00 AM', name:'Nakamise Shopping Street', detail:'Budget ₹500 • Snacks & souvenirs'},
                    {t:'12:00 PM', name:'Tempura Daikokuya lunch', detail:'~₹1000 • Since 1887, legendary tempura'},
                    {t:'03:00 PM', name:'Akihabara electronics & anime district', detail:'Free • Nerd paradise'},
                    {t:'08:00 PM', name:'Izakaya dinner & sake', detail:'~₹1200 • Salaryman vibes'}
                ]},
                { title:'Kyoto Day Trip', items:[
                    {t:'07:00 AM', name:'Shinkansen to Kyoto', detail:'~₹3000 one-way • Book JR Pass ahead'},
                    {t:'10:00 AM', name:'Fushimi Inari 10,000 torii gates hike', detail:'Free • 2hr full hike, go early'},
                    {t:'01:00 PM', name:'Nishiki Market "Kitchen of Kyoto"', detail:'Free to browse • ₹300 for snacks'},
                    {t:'03:00 PM', name:'Arashiyama Bamboo Grove', detail:'Free • 5min walk from Arashiyama station'},
                    {t:'07:00 PM', name:'Gion geisha district evening walk', detail:'Free • Subtle, dignified, unforgettable'}
                ]},
                { title:'Mt Fuji & Osaka', items:[
                    {t:'07:00 AM', name:'Day trip to Hakone / Mt Fuji 5th Station', detail:'~₹2500 Romancecar train + bus'},
                    {t:'04:00 PM', name:'Overnight bus or train to Osaka', detail:'~₹1500 Highway bus'},
                    {t:'08:00 PM', name:'Dotonbori neon strip food crawl', detail:'~₹600 • Takoyaki, okonomiyaki, gyoza'},
                    {t:'10:00 PM', name:"Amerikamura bars", detail:"~₹500 • Osaka's youth nightlife hub"}
                ]},
                { title:'Osaka Food & Osaka Castle', items:[
                    {t:'09:00 AM', name:'Osaka Castle & park', detail:'₹600 entry • 16th century fortress'},
                    {t:'12:00 PM', name:'Kuromon Ichiba Market lunch', detail:'~₹500 • Fresh sashimi at the stalls'},
                    {t:'03:00 PM', name:'TeamLab Botanical Garden', detail:'~₹2500 • Night tickets only, book ahead'},
                    {t:'08:00 PM', name:'Farewell Wagyu dinner at Orishiki', detail:'~₹3000 • Go out in style'}
                ]},
                { title:'Free Day – Day Trips or Shopping', items:[
                    {t:'10:00 AM', name:'Nara deer park day trip', detail:'₹500 round trip by train • Feed wild deer'},
                    {t:'02:00 PM', name:'Shinsaibashi shopping arcade', detail:'Budget ₹1000–3000'},
                    {t:'05:00 PM', name:'Tenjinbashisuji, longest shopping street', detail:'4km of local shops & eateries'},
                    {t:'08:00 PM', name:'Farewell yakiniku BBQ dinner', detail:'~₹1800 • Group grill session'}
                ]}
            ]
        },
        Singapore: {
            days: [
                { title:'Arrival – Marina Bay & Gardens by the Bay', items:[
                    {t:'02:00 PM', name:'Check-in at hostel near Bugis', detail:'~₹1800/night • MRT everywhere'},
                    {t:'04:00 PM', name:'Marina Bay Sands rooftop pool view', detail:'₹2200 hotel guest deck • Worth peeking'},
                    {t:'07:00 PM', name:'Gardens by the Bay Garden Rhapsody show', detail:'Free at 7:45PM & 8:45PM daily'},
                    {t:'09:00 PM', name:'Dim Sum at Ya Kun Kaya Toast supper', detail:'~₹200 • Kaya toast+soft eggs ritual'}
                ]},
                { title:'Sentosa & Universal Studios', items:[
                    {t:'09:00 AM', name:'Universal Studios Singapore', detail:'~₹5000 ticket • Full day needed'},
                    {t:'06:00 PM', name:'Siloso Beach sunset', detail:'Free • Beachside bars, chill out'},
                    {t:'08:00 PM', name:'Resorts World Sentosa dinner buffet', detail:'~₹2500 • Endless seafood'}
                ]},
                { title:'Culture & Hawker Centers', items:[
                    {t:'09:00 AM', name:'Chinatown Heritage Centre + temples', detail:'₹600 entry • Full morning'}  ,
                    {t:'12:00 PM', name:'Maxwell Food Centre hawker lunch', detail:'~₹150–250 • Tian Tian Hainanese chicken rice'},
                    {t:'03:00 PM', name:'Little India & Arab Street street art walk', detail:'Free • Colourful & photogenic'},
                    {t:'07:00 PM', name:'Lau Pa Sat hawker dinner & satay street', detail:'~₹400 • Smoke, skewers & Tiger beer'}
                ]},
                { title:'Shopping & Departure Prep', items:[
                    {t:'10:00 AM', name:'Orchard Road shopping', detail:'Budget what you dare • ION Orchard'},
                    {t:'01:00 PM', name:'Last hawker meal at Old Airport Road', detail:"~₹200 • Locals' favourite"},
                    {t:'03:00 PM', name:'Haw Par Villa (free quirky museum)', detail:'Free entry • Bizarre Chinese mythology park'},
                    {t:'07:00 PM', name:'Rooftop drinks at 1-Altitude', detail:'~₹1500 min. spend • 63F, best skyline view'}
                ]}
            ]
        },
        Nepal: {
            days: [
                { title:'Kathmandu Arrival', items:[
                    {t:'02:00 PM', name:'Check-in at Thamel district', detail:'~₹400/night • Backpacker hub'},
                    {t:'04:00 PM', name:'Pashupatinath Temple evening aarti', detail:'Free • Cremation ghats on Bagmati River'},
                    {t:'07:00 PM', name:'Dinner at OR2K restaurant rooftop', detail:'~₹300 • Great Dal Bhat & city views'},
                    {t:'09:00 PM', name:'Thamel bar street', detail:'~₹150/beer • Live folk music everywhere'}
                ]},
                { title:'Kathmandu Valley Temples', items:[
                    {t:'08:00 AM', name:'Swayambhunath (Monkey Temple) sunrise', detail:'₹90 entry • 365 steps, peaceful summit'},
                    {t:'11:00 AM', name:'Bouddhanath Stupa walk', detail:'₹90 entry • Giant mandala stupa'},
                    {t:'01:00 PM', name:'Momo @ Boudha Noodles', detail:'~₹100 • Best momos in the valley'},
                    {t:'04:00 PM', name:'Patan Durbar Square', detail:'₹260 entry • Perfectly preserved Newari architecture'}
                ]},
                { title:'Pokhara Day', items:[
                    {t:'07:00 AM', name:'Tourist bus to Pokhara', detail:'~₹400 • 6-7hrs, scenic mountain highway'},
                    {t:'04:00 PM', name:'Lakeside Phewa Lake sunset boat', detail:'₹150/hr • Fishtail mountain reflection'},
                    {t:'07:00 PM', name:'Lakeside dinner & live folk music', detail:'~₹250 • Ask for Dal Bhat set'},
                    {t:'09:00 PM', name:'Busy Bee bar', detail:'~₹150/beer • Popular with trekkers'}
                ]},
                { title:'Sunrise at Sarangkot + Paragliding', items:[
                    {t:'04:30 AM', name:'Sarangkot viewpoint for sunrise', detail:'₹50 taxi + ₹50 entry • Watch Annapurna glow'},
                    {t:'09:00 AM', name:'Paragliding over Pokhara valley', detail:'~₹3500 • 30min flight, GoPro included'},
                    {t:'02:00 PM', name:'Davis Falls & Gupteshwor Cave', detail:'₹100 each • Underground cave + waterfall'},
                    {t:'07:00 PM', name:'Last Pokhara dinner at Caffe Concerto', detail:'~₹350 • Italian-Nepali fusion'}
                ]},
                { title:'Chitwan National Park', items:[
                    {t:'07:00 AM', name:'Drive/bus to Chitwan', detail:'~₹500 • 4hr through jungle highway'},
                    {t:'12:00 PM', name:'Jungle elephant safari (ethical, observing)', detail:'~₹2000 • Rhinos & deer guaranteed'},
                    {t:'04:00 PM', name:'Canoe ride on Rapti River', detail:'~₹400 • Crocodile spotting'},
                    {t:'07:00 PM', name:'Tharu cultural dance show + dinner', detail:'~₹500 all-in'}
                ]}
            ]
        }
    };

    // Generic fallback template for destinations without full data
    function genericDays(dest, n) {
        const templates = [
            { title:`${dest} Arrival & City Orientation`, items:[
                {t:'02:00 PM', name:`Check-in to central hostel/guesthouse`, detail:'Budget ₹500–1200/night • Use Hostelworld or Booking.com'},
                {t:'04:00 PM', name:'Old Town / City Centre walk', detail:'Free • Absorb the vibe, find cheap eats'},
                {t:'07:00 PM', name:'Local street food dinner', detail:'~₹200–400 • Ask locals for their go-to spot'},
                {t:'09:00 PM', name:'Rooftop bar or night market', detail:'~₹300–600 • First night vibes'}
            ]},
            { title:`${dest} Major Sights Day`, items:[
                {t:'09:00 AM', name:'Top landmark / monument visit', detail:'₹100–500 entry • Go early to beat crowds'},
                {t:'12:00 PM', name:'Local market lunch', detail:'~₹150–300 • Freshest food at best prices'},
                {t:'03:00 PM', name:'Museum or cultural site', detail:'~₹100–300 entry • Know the history'},
                {t:'07:00 PM', name:'Dinner at recommended local restaurant', detail:'~₹400–800'}
            ]},
            { title:`${dest} Nature / Day Trip`, items:[
                {t:'08:00 AM', name:'Nature spot or nearby village day trip', detail:'~₹500–1500 incl. transport'},
                {t:'01:00 PM', name:'Picnic lunch or local dhaba/warung', detail:'~₹200–400'},
                {t:'04:00 PM', name:'Sunset viewpoint', detail:'Free • Golden hour photography'},
                {t:'08:00 PM', name:'Night market or farewell dinner', detail:'~₹300–600'}
            ]},
            { title:`${dest} Adventure Day`, items:[
                {t:'09:00 AM', name:'Adventure activity (trek, dive, bike)', detail:'~₹1000–3000 • Book day before'},
                {t:'02:00 PM', name:'Recovery lunch', detail:'~₹200–400'},
                {t:'05:00 PM', name:'Spa / massage session', detail:'~₹500–1000 • Well deserved'},
                {t:'08:00 PM', name:'Local craft beer bar or hawker dinner', detail:'~₹400–700'}
            ]},
            { title:`${dest} Local Life Day`, items:[
                {t:'08:00 AM', name:'Morning local market walk', detail:'Free • Watch the city wake up'},
                {t:'10:00 AM', name:'Cooking class or food tour', detail:'~₹1500–3000 incl. meal'},
                {t:'02:00 PM', name:'Neighbourhood café & journaling', detail:'~₹150 • Slow travel moment'},
                {t:'06:00 PM', name:'Sunset cruise or harbour walk', detail:'~₹500–1500'},
                {t:'09:00 PM', name:'Night out with hostel crew', detail:'~₹500–1000 • Make lifelong friends'}
            ]},
            { title:`${dest} Shopping & Departure Prep`, items:[
                {t:'10:00 AM', name:'Souvenir & local goods shopping', detail:'Budget ₹500–2000'},
                {t:'01:00 PM', name:'Last local meal', detail:"~₹200–500 • Eat what you'll miss most"},
                {t:'04:00 PM', name:'Final sightseeing or café catch-up', detail:'Free • Savour the last hours'},
                {t:'07:00 PM', name:'Farewell dinner', detail:'~₹400–800 • Go out with a bang'}
            ]}
        ];
        const result = [];
        for (let i = 0; i < n; i++) {
            result.push(templates[i % templates.length]);
        }
        return result;
    }

    function buildItineraryHTML(dest, days) {
        const data = DEST_DATA[dest];
        const dayTemplates = data ? data.days : [];
        let html = '';
        for (let d = 0; d < days; d++) {
            const dayData = dayTemplates[d] || genericDays(dest, days)[d] || genericDays(dest, 6)[d % 6];
            html += `
            <div class="itin-day">
                <div class="itin-day-header">
                    <span class="itin-day-num">Day ${d + 1}</span>
                    <span class="itin-day-title">${dayData.title}</span>
                </div>
                <div class="itin-timeline">
                    ${dayData.items.map(item => `
                    <div class="itin-item">
                        <div class="itin-time">${item.t}</div>
                        <div>
                            <div class="itin-item-title">${item.name}</div>
                            <div class="itin-item-detail">${item.detail}</div>
                        </div>
                    </div>`).join('')}
                </div>
            </div>`;
        }
        return html;
    }

    // ── Modal Logic ────────────────────────────────────────
    const modal = document.getElementById('itinerary-modal');
    const modalTitle = document.getElementById('itin-title');
    const modalSubtitle = document.getElementById('itin-subtitle');
    const modalFlag = document.getElementById('itin-flag');
    const modalBody = document.getElementById('itin-body');

    function openModal(dest, days) {
        const flag = DEST_FLAGS[dest] || '🗺️';
        modalFlag.textContent = flag;
        modalTitle.textContent = `${dest} – ${days}-Day Itinerary`;
        modalSubtitle.textContent = `Curated day-by-day plan for Indian travelers • Updated 2025`;
        modal.setAttribute('aria-hidden', 'false');
        modal.classList.add('open');
        document.body.style.overflow = 'hidden';

        // Show loading briefly for feel
        modalBody.innerHTML = `<div class="itin-loading"><div class="itin-spinner"></div><span>Building your ${days}-day ${dest} plan…</span></div>`;
        setTimeout(() => {
            modalBody.innerHTML = buildItineraryHTML(dest, days);
        }, 700);
    }

    function closeModal() {
        modal.classList.remove('open');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    document.getElementById('itin-close').addEventListener('click', closeModal);
    document.getElementById('itin-close-footer').addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

    // ── Wire up all Get Itinerary buttons ──────────────────
    document.querySelectorAll('.get-itinerary-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const card = btn.closest('.destination-card');
            const h3 = card.querySelector('h3[data-destination]');
            const dest = h3 ? h3.getAttribute('data-destination') : 'Unknown';
            const daysInput = card.querySelector('.days-input');
            const days = Math.min(Math.max(parseInt(daysInput.value) || 5, 1), 30);
            openModal(dest, days);
        });
    });

    // ── Login Dropdown ────────────────────────────────────
    const loginWrapper = document.querySelector('.login-wrapper');
    const navLoginBtn = document.getElementById('nav-login-btn');
    const loginDropdown = document.getElementById('login-dropdown');
    
    if (navLoginBtn && loginDropdown) {
        navLoginBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            loginDropdown.classList.toggle('open');
        });
        
        // Close on outside click
        document.addEventListener('click', (e) => {
            if (!loginWrapper.contains(e.target)) {
                loginDropdown.classList.remove('open');
            }
        });
    }

});
