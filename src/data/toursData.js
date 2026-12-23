// Comprehensive Tour & Destination Data for Sikles and Mustang expeditions
// Based in Pokhara, Nepal

export const DESTINATIONS = [
  {
    id: 'kapuche-lake',
    name: 'Kapuche Glacier Lake',
    region: 'Sikles',
    elevation: '2,450 m',
    highlight: 'Lowest Altitude Glacial Lake in the World',
    tag: 'Glacial Wonder',
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1000&auto=format&fit=crop',
    description: 'Nestled beneath Annapurna II and IV, Kapuche is famous as the lowest-elevation glacial lake on planet earth. Crystal-clear emerald waters frequently drift with miniature icebergs.',
    bestSeason: 'Sept – Dec & March – May',
    difficulty: 'Moderate',
    avgDays: '3 - 4 Days'
  },
  {
    id: 'lo-manthang',
    name: 'Lo Manthang Walled City',
    region: 'Upper Mustang',
    elevation: '3,840 m',
    highlight: 'Ancient Tibetan Kingdom & Royal Palace',
    tag: 'Cultural Heritage',
    image: 'https://images.unsplash.com/photo-1585409677983-0f6c41ca9c3b?q=80&w=1000&auto=format&fit=crop',
    description: 'The legendary walled capital of Upper Mustang preserved in time. Explore 14th-century monasteries, the 4-story King’s Palace, and ancient Buddhist murals untouched by modern decay.',
    bestSeason: 'April – Nov (Monsoon Rain Shadow)',
    difficulty: 'Moderate to Challenging',
    avgDays: '5 - 8 Days'
  },
  {
    id: 'sikles-village',
    name: 'Sikles Gurung Village',
    region: 'Sikles',
    elevation: '1,980 m',
    highlight: 'Traditional Gurung Culture & Eco-Village',
    tag: 'Authentic Homestay',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1000&auto=format&fit=crop',
    description: 'One of the largest, cleanest, and most traditional Gurung settlements in Nepal. Stone-slate roofs, warm local hospitality, authentic Gurung cuisine, and panoramic mountain sunrises.',
    bestSeason: 'Year Round',
    difficulty: 'Easy to Moderate',
    avgDays: '2 - 3 Days'
  },
  {
    id: 'muktinath-temple',
    name: 'Muktinath Sacred Temple',
    region: 'Lower Mustang',
    elevation: '3,710 m',
    highlight: '108 Holy Water Spouts & Sacred Flame',
    tag: 'Spiritual Sanctuary',
    image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1000&auto=format&fit=crop',
    description: 'A deeply revered pilgrimage site where liberation (Moksha) is sought. Features 108 stone spouts from mountain springs, an eternal burning natural flame, and Dhaulagiri mountain vistas.',
    bestSeason: 'March – June & Sept – Dec',
    difficulty: 'Easy (Jeep Accessible)',
    avgDays: '3 - 5 Days'
  },
  {
    id: 'kori-danda',
    name: 'Kori Danda Alpine Ridge',
    region: 'Sikles',
    elevation: '3,800 m',
    highlight: '360° Amphitheater of Lamjung & Annapurna',
    tag: 'Wilderness Trek',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1000&auto=format&fit=crop',
    description: 'A pristine highland wilderness above Sikles carpeted in alpine meadows. Famous for thunderous avalanche views across the valley and dramatic ocean-of-clouds sunsets.',
    bestSeason: 'Oct – Dec & March – May',
    difficulty: 'Strenuous',
    avgDays: '4 - 5 Days'
  },
  {
    id: 'chhoser-caves',
    name: 'Chhoser Sky Caves & Ghar Gumba',
    region: 'Upper Mustang',
    elevation: '3,920 m',
    highlight: '3,000-Year-Old Cliffside Cave Chambers',
    tag: 'Archaeological Wonder',
    image: 'https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?q=80&w=1000&auto=format&fit=crop',
    description: 'Mysterious hand-carved cliff dwellings stacked five stories high into ochre canyons. Visit Shija Jhong Cave and Lo Gekar Monastery, the oldest Tibetan Buddhist monastery.',
    bestSeason: 'May – Oct',
    difficulty: 'Easy to Moderate (4WD)',
    avgDays: '6 - 7 Days'
  },
  {
    id: 'marpha-kagbeni',
    name: 'Marpha & Kagbeni Oasis',
    region: 'Lower Mustang',
    elevation: '2,670 m',
    highlight: 'Apple Orchards & Medieval Canyon Fortress',
    tag: 'Thakali Culture',
    image: 'https://images.unsplash.com/photo-1571863533956-01c88e79957e?q=80&w=1000&auto=format&fit=crop',
    description: 'Walk the immaculate cobblestone alleys of Marpha tasting fresh apple brandy and authentic Thakali Thali, then enter the wind-carved fortress gate of Kagbeni along the holy Kali Gandaki.',
    bestSeason: 'Year Round (Except July heavy rains in lowlands)',
    difficulty: 'Easy',
    avgDays: '3 - 4 Days'
  },
  {
    id: 'khumai-danda',
    name: 'Khumai Danda & Machhapuchhre Face',
    region: 'Sikles',
    elevation: '3,245 m',
    highlight: 'Direct Face-to-Face View of Mt. Fishtail',
    tag: 'Trending Viewpoint',
    image: 'https://images.unsplash.com/photo-1454496522488-7a8e488e8606?q=80&w=1000&auto=format&fit=crop',
    description: 'The closest possible vantage point to the sacred Fish Tail peak (Machhapuchhre). A vibrant ridge trek rising directly north of Pokhara valley.',
    bestSeason: 'Sept – Dec & Feb – May',
    difficulty: 'Moderate',
    avgDays: '3 Days'
  }
];

export const TOUR_PACKAGES = [
  {
    id: 'pkg-kapuche-sikles-3d',
    title: 'Kapuche Glacier Lake & Sikles Village Expedition',
    region: 'Sikles',
    style: 'Trek & Homestay',
    duration: '3 Days / 2 Nights',
    departure: 'Daily from Pokhara Lakeside',
    groupSize: '2 - 12 Persons',
    difficulty: 'Moderate',
    rating: 4.9,
    reviewsCount: 148,
    badge: 'Most Popular',
    coverImage: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1000&auto=format&fit=crop',
    summary: 'Journey from Pokhara to the historical Gurung village of Sikles, then trek through pristine river canyons and sub-tropical moss forests to reach Kapuche—the lowest glacial lake on Earth at 2,450m.',
    pricing: {
      nepali: {
        pricePerPerson: 12500,
        currency: 'NPR',
        currencySymbol: 'रु',
        note: 'All-inclusive: 4WD Jeep transport from Pokhara, village homestay, all meals (Dal Bhat & local chicken), certified mountain guide, and Kapuche entry fee.'
      },
      foreigner: {
        pricePerPerson: 220,
        currency: 'USD',
        currencySymbol: '$',
        note: 'Includes ACAP Permit, TIMS card, private 4WD Scorpio transfer from/to Pokhara hotel, English-speaking licensed guide, local porter, all meals, and homestay.'
      }
    },
    itinerary: [
      {
        day: 1,
        title: 'Scenic 4WD Jeep from Pokhara to Sikles Village (1,980m)',
        description: 'Morning pickup from your Pokhara hotel. Enjoy a thrilling 4-hour scenic drive along the roaring Madi River. Arrive at Sikles, check into a warm Gurung homestay, taste organic herbal tea, and tour the historic village, local weaving center, and sunset viewpoint over Annapurna II.',
        meals: 'Lunch & Dinner',
        stay: 'Traditional Gurung Homestay'
      },
      {
        day: 2,
        title: 'Trek Sikles to Hugu Goth & Kapuche Glacial Lake (2,450m) – Return to Sikles',
        description: 'Early breakfast and trek down through rhododendron groves across suspension bridges into the Kapuche river gorge. Arrive at Kapuche Glacial Lake surrounded by sheer rock faces. Watch pieces of ice tumble into the sapphire waters. Trek back to Sikles for a celebratory local dinner with Gurung folklore.',
        meals: 'Breakfast, Packed Lunch, Dinner',
        stay: 'Traditional Gurung Homestay'
      },
      {
        day: 3,
        title: 'Sunrise Panorama at Sikles Viewpoint & Return to Pokhara',
        description: 'Witness an awe-inspiring golden sunrise lighting up Lamjung Himal and Annapurna IV. After a traditional Gurung breakfast (Kodoko Roti & wild honey), board our 4WD vehicle back to Pokhara, arriving by 2:00 PM.',
        meals: 'Breakfast & Lunch',
        stay: 'Return to Pokhara'
      }
    ],
    inclusions: [
      'Round-trip 4WD private transportation from Pokhara Lakeside',
      'All accommodation in authentic eco-homestays with hot shower',
      'Full board meals (Breakfast, Lunch, Dinner & Mountain tea)',
      'Government certified local Gurung expedition guide',
      'First Aid Medical Kit & Oxymeter altitude safety check',
      'All local environmental & conservation permits (ACAP for foreigners)'
    ],
    exclusions: [
      'Personal drinks (soft drinks, beer, bottled water)',
      'Travel insurance & emergency helicopter rescue',
      'Tips for guide and driver'
    ],
    highlights: [
      'Walk alongside miniature icebergs at 2,450m elevation',
      'Immerse in indigenous Gurung customs and stone alleyways',
      'Direct vistas of Annapurna II, Annapurna IV, and Lamjung Himal',
      'Eco-friendly low-impact sustainable travel supported by Pokhara locals'
    ]
  },
  {
    id: 'pkg-upper-mustang-jeep-7d',
    title: 'Upper Mustang 4WD Overland Expedition to Lo Manthang',
    region: 'Upper Mustang',
    style: '4WD Jeep Overland',
    duration: '7 Days / 6 Nights',
    departure: 'Every Sunday & Custom Private Departures',
    groupSize: '4 - 10 Persons (High-Clearance Scorpio/Hilux)',
    difficulty: 'Easy to Moderate',
    rating: 5.0,
    reviewsCount: 94,
    badge: 'Signature Expedition',
    coverImage: 'https://images.unsplash.com/photo-1585409677983-0f6c41ca9c3b?q=80&w=1000&auto=format&fit=crop',
    summary: 'Traverse the dramatic Kali Gandaki gorge into the rain-shadow desert of the ancient Forbidden Kingdom. Witness painted red cliffs, sacred sky caves, and the royal palace inside the walled citadel of Lo Manthang.',
    pricing: {
      nepali: {
        pricePerPerson: 42000,
        currency: 'NPR',
        currencySymbol: 'रु',
        note: 'Special Domestic Package: Covers luxury 4WD Scorpio vehicle with fuel, experienced mountain pilot, tea house lodges, all 3 daily meals, and Mustang entry registrations.'
      },
      foreigner: {
        pricePerPerson: 1350,
        currency: 'USD',
        currencySymbol: '$',
        note: 'Mandatory Government Upper Mustang Restricted Area Permit ($500 USD per person included), ACAP Permit, licensed government guide, 4WD Scorpio, deluxe Tibetan lodges, and all meals.'
      }
    },
    itinerary: [
      {
        day: 1,
        title: 'Pokhara to Tatopani / Kalopani via Beni (2,530m)',
        description: 'Depart Pokhara Lakeside early. Drive past lush waterfalls and terraced hills. Cross into the world’s deepest gorge carved between Dhaulagiri (8,167m) and Annapurna I (8,091m). Relax in natural geothermal hot springs.',
        meals: 'Lunch & Dinner',
        stay: 'Mountain Lodge with Dhaulagiri View'
      },
      {
        day: 2,
        title: 'Drive through Marpha & Jomsom to Kagbeni Gateway (2,804m)',
        description: 'Explore the whitewashed village of Marpha and taste apple pies. Continue along the windy Kali Gandaki riverbed to Kagbeni, the medieval fortress town with its 500-year-old red monastery.',
        meals: 'Breakfast, Lunch, Dinner',
        stay: 'Heritage Lodge in Kagbeni'
      },
      {
        day: 3,
        title: 'Enter Upper Mustang: Kagbeni to Syangboche & Ghami (3,520m)',
        description: 'Pass the restricted permit checkpoint. Drive past towering ochre spires, canyon tunnels, and picturesque high-altitude desert villages like Chele, Samar, and Syangboche with lunch overlooking Annapurna.',
        meals: 'Breakfast, Lunch, Dinner',
        stay: 'Tibetan Tea House in Ghami'
      },
      {
        day: 4,
        title: 'Ghami past the Longest Mani Wall to Lo Manthang (3,840m)',
        description: 'Marvel at the longest painted Buddhist Mani prayer wall in Nepal and the blood-red cliffs of Dhakmar. Cross the Tsarang pass and descend onto the plateau of Lo Manthang, entering through its ancient fortress gates.',
        meals: 'Breakfast, Lunch, Dinner',
        stay: 'Deluxe Heritage Hotel in Lo Manthang'
      },
      {
        day: 5,
        title: 'Lo Manthang, Chhoser Sky Caves & Nepal-China Korala Border',
        description: 'Explore the 5-story Jhong Sky Caves carved into sheer sandstone cliffs, visit the century-old Nyphu and Garphu cave monasteries, and drive to the international border at Korala Pass (4,660m). Sunset over the King’s Palace.',
        meals: 'Breakfast, Lunch, Dinner',
        stay: 'Deluxe Heritage Hotel in Lo Manthang'
      },
      {
        day: 6,
        title: 'Lo Manthang to Muktinath Temple & Jomsom (3,710m)',
        description: 'Drive southward with sweeping perspectives of the Nilgiri and Tilicho peaks. Arrive at the holy shrine of Muktinath. Cleanse under the 108 stone water spouts and witness the eternal flame. Drive down to Jomsom.',
        meals: 'Breakfast, Lunch, Dinner',
        stay: 'Comfort Hotel in Jomsom'
      },
      {
        day: 7,
        title: 'Jomsom to Pokhara Lakeside',
        description: 'Scenic return journey down the mountain corridor through Tatopani and Kushma (world’s second highest bungee bridge). Arrive in Pokhara in the evening for a celebratory dinner overlooking Phewa Lake.',
        meals: 'Breakfast & Lunch',
        stay: 'Drop-off at your Pokhara Lakeside Hotel'
      }
    ],
    inclusions: [
      'High-clearance 4WD Scorpio / Toyota Hilux with seasoned high-altitude driver',
      'All fuel, toll taxes, vehicle maintenance, and driver expenses',
      'Upper Mustang Special Restricted Area Permit ($500 USD for foreigners included)',
      'Annapurna Conservation Area Project (ACAP) permit & TIMS card',
      'Expert government-licensed guide knowledgeable in Mustang history',
      '6 nights premium hotel & tea house accommodations with twin beds',
      'All meals throughout the journey (Breakfast, Lunch, and Dinner)',
      'Oxygen cylinder and emergency satellite communication readiness'
    ],
    exclusions: [
      'Nepal Tourist Visa fees',
      'Personal expenses, horse riding, hot showers in high altitude, alcohol',
      'International / Domestic airfare (available as Pokhara-Jomsom flight add-on)'
    ],
    highlights: [
      'Step back in time inside the ancient walled kingdom of Lo Manthang',
      'Explore 3,000-year-old cliffside sky caves used by ancient civilizations',
      'Visit Muktinath temple sacred to both Hindu and Buddhist pilgrims',
      'Cross the deepest river gorge on earth along the Kali Gandaki'
    ]
  },
  {
    id: 'pkg-lower-mustang-muktinath-4d',
    title: 'Lower Mustang & Muktinath Pilgrimage 4WD Tour',
    region: 'Lower Mustang',
    style: '4WD Jeep Pilgrimage & Sightseeing',
    duration: '4 Days / 3 Nights',
    departure: 'Daily Departures from Pokhara',
    groupSize: '2 - 14 Persons',
    difficulty: 'Easy',
    rating: 4.8,
    reviewsCount: 210,
    badge: 'Family & Pilgrim Favorite',
    coverImage: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1000&auto=format&fit=crop',
    summary: 'A comfortable, spiritually enriching road adventure from Pokhara visiting Kushma, Tatopani Hot Springs, Marpha apple orchards, Jomsom, and holy Muktinath temple without the costly Upper Mustang restricted permit.',
    pricing: {
      nepali: {
        pricePerPerson: 16500,
        currency: 'NPR',
        currencySymbol: 'रु',
        note: 'Best value for families and groups: Includes 4WD jeep transport, hotel stays with attached bathrooms, all meals, and dedicated tour captain.'
      },
      foreigner: {
        pricePerPerson: 360,
        currency: 'USD',
        currencySymbol: '$',
        note: 'Standard ACAP Permit & TIMS included (No expensive $500 Upper Mustang permit required). Private jeep, English guide, comfortable hotels, and full board.'
      }
    },
    itinerary: [
      {
        day: 1,
        title: 'Pokhara to Tatopani Hot Springs & Kalopani (2,530m)',
        description: 'Morning pickup from Pokhara. Cross Kushma suspension bridge and drive through Myagdi valley. Bathe in Tatopani natural hot springs and stay in Kalopani overlooking Mt. Dhaulagiri.',
        meals: 'Lunch & Dinner',
        stay: 'Kalopani Guest House'
      },
      {
        day: 2,
        title: 'Kalopani to Marpha Village, Jomsom & Muktinath (3,710m)',
        description: 'Tour Marpha’s stone alleyways and organic apple orchards. Drive past Jomsom to the holy shrine of Muktinath. Perform rituals, take a holy shower in 108 spouts, and witness Jwala Mai eternal flame.',
        meals: 'Breakfast, Lunch, Dinner',
        stay: 'Hotel Grand Shambala Muktinath'
      },
      {
        day: 3,
        title: 'Muktinath Sunrise, Kagbeni Fortress & Dhumba Lake to Jomsom',
        description: 'Enjoy a glorious sunrise over the Thorong La mountain range. Visit Kagbeni village and the sacred emerald-green Dhumba Lake located at the base of Mount Nilgiri. Evening stroll in Jomsom market.',
        meals: 'Breakfast, Lunch, Dinner',
        stay: 'Hotel Om’s Home Jomsom'
      },
      {
        day: 4,
        title: 'Jomsom to Pokhara with Shaligram fossil hunting',
        description: 'Search for ancient ammonite fossils (Shaligram) along the Kali Gandaki riverbed. Drive comfortably back to Pokhara Lakeside, arriving by late afternoon.',
        meals: 'Breakfast & Lunch',
        stay: 'Drop-off at Pokhara'
      }
    ],
    inclusions: [
      'Private 4WD Mahindra Scorpio / Toyota Hiace with experienced pilot',
      '3 nights accommodation in handpicked comfortable mountain hotels',
      'All meals (Breakfast, Lunch, and Dinner)',
      'ACAP Permit & TIMS permit fees',
      'Muktinath darshan and temple assistance',
      'Tatopani hot spring natural pool entry'
    ],
    exclusions: [
      'Personal drinks and bottled water',
      'Horse or pony ride charges in Muktinath',
      'Personal tips & travel insurance'
    ],
    highlights: [
      'Holistic Muktinath Darshan with 108 holy spouts',
      'Relaxation in natural thermal sulfur hot springs',
      'Taste pure apple cider, pies, and organic Thakali cuisine in Marpha',
      'Stunning views of Dhaulagiri, Nilgiri, Annapurna, and Tukuche Peak'
    ]
  },
  {
    id: 'pkg-kori-danda-sikles-5d',
    title: 'Kori Danda & Kapuche Wilderness High Trek',
    region: 'Sikles',
    style: 'Alpine Trekking & Wild Camping',
    duration: '5 Days / 4 Nights',
    departure: 'Every Friday & Custom Dates',
    groupSize: '2 - 8 Persons',
    difficulty: 'Strenuous',
    rating: 4.95,
    reviewsCount: 67,
    badge: 'Adventure Trekker Pick',
    coverImage: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1000&auto=format&fit=crop',
    summary: 'The ultimate ridge trek of the Annapurna sanctuary. Climb through Sikles up to Kori Danda (3,800m) with front-row seats to avalanches on Annapurna II, then descend into the Kapuche glacial basin.',
    pricing: {
      nepali: {
        pricePerPerson: 22000,
        currency: 'NPR',
        currencySymbol: 'रु',
        note: 'Includes 4WD transfer, camping/lodge gear, mountain guide, porters, high-energy mountain meals, and hot drinks.'
      },
      foreigner: {
        pricePerPerson: 490,
        currency: 'USD',
        currencySymbol: '$',
        note: 'All-inclusive: ACAP permits, TIMS card, licensed mountain wilderness guide, porters, camping/homestay fees, full board, and transport.'
      }
    },
    itinerary: [
      {
        day: 1,
        title: 'Drive Pokhara to Sikles Village (1,980m)',
        description: 'Jeep ride along Madi river valley to Sikles. Afternoon acclimatization walk through the traditional Gurung settlement and overnight at a local homestay.',
        meals: 'Lunch & Dinner',
        stay: 'Sikles Homestay'
      },
      {
        day: 2,
        title: 'Trek Sikles to Tasa Camp / Kori Base (3,100m)',
        description: 'Steep ascent through pristine oak, bamboo, and rhododendron forests. Enjoy panoramic views of Pokhara valley behind and dramatic craggy peaks ahead.',
        meals: 'Breakfast, Packed Lunch, Dinner',
        stay: 'Mountain Hut / Wilderness Camp'
      },
      {
        day: 3,
        title: 'Reach Kori Danda High Ridge (3,800m) & Thulo Kori',
        description: 'Climb onto the high alpine meadow of Kori. Marvel at the sheer south wall of Annapurna II and Lamjung Himal towering right in front of your eyes. Magnificent sea of clouds sunset.',
        meals: 'Breakfast, Lunch, Dinner',
        stay: 'Kori Ridge Shelter'
      },
      {
        day: 4,
        title: 'Descent toward Kapuche Glacier Lake Basin (2,450m)',
        description: 'Traverse downhill towards the Kapuche glacial lake. Marvel at the floating blue ice floes and serene reflections before heading to Hugu Goth.',
        meals: 'Breakfast, Lunch, Dinner',
        stay: 'Hugu Goth Hut'
      },
      {
        day: 5,
        title: 'Return Trek to Sikles and 4WD Drive to Pokhara',
        description: 'Morning walk back into Sikles village for a warm celebratory lunch. Board our 4WD vehicle back to Pokhara, arriving by late afternoon.',
        meals: 'Breakfast & Lunch',
        stay: 'Pokhara Lakeside'
      }
    ],
    inclusions: [
      'Round-trip 4WD transport from Pokhara',
      'Wilderness trekking guide and dedicated porters',
      'High-altitude sleeping mats, tents & cozy homestay rooms',
      'All warm meals and boiled drinking water',
      'All local permits and Annapurna park fees'
    ],
    exclusions: [
      'Personal gear (down jacket, trekking boots, sleeping bag)',
      'Personal snacks, chocolate, and energy drinks',
      'Emergency evacuation insurance'
    ],
    highlights: [
      'Reach 3,800m with zero commercial crowds',
      'Unmatched panoramic view of Annapurna II (7,937m) face',
      'Experience both alpine meadows of Kori and glacial waters of Kapuche'
    ]
  },
  {
    id: 'pkg-mustang-heli-luxury-1d',
    title: 'Mustang Muktinath & Lo Manthang Luxury Helicopter Tour',
    region: 'Upper Mustang',
    style: 'Luxury Helicopter Flight',
    duration: '1 Day (3 - 4 Hours)',
    departure: 'Pokhara Airport Daily (Weather Permitting)',
    groupSize: '1 - 5 Persons per flight',
    difficulty: 'Easy',
    rating: 5.0,
    reviewsCount: 38,
    badge: 'VIP Exclusive',
    coverImage: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1000&auto=format&fit=crop',
    summary: 'The ultimate luxury experience: Take off from Pokhara, fly over the Annapurna and Dhaulagiri massifs, land at Muktinath for holy puja, and fly past the red canyon cliffs of Lo Manthang with champagne breakfast.',
    pricing: {
      nepali: {
        pricePerPerson: 48000,
        currency: 'NPR',
        currencySymbol: 'रु',
        note: 'Shared flight seat (NPR 48,000 per person) or Private charter (NPR 235,000 up to 5 pax). Includes airport transfers, VIP temple darshan, and airport taxes.'
      },
      foreigner: {
        pricePerPerson: 850,
        currency: 'USD',
        currencySymbol: '$',
        note: 'Shared seat ($850 USD per person) or Private charter ($3,900 USD). ACAP permit, Muktinath landing permit, and Pokhara hotel transfers included.'
      }
    },
    itinerary: [
      {
        day: 1,
        title: 'Morning Helicopter Flight over Annapurna to Muktinath & Mustang Plateau',
        description: '6:30 AM pickup from your Pokhara resort. Take off from Pokhara Airport. Soar over Phewa Lake, Sarangkot, Poon Hill, and enter the deep Kali Gandaki valley flanked by 8,000-meter giants. Land at Muktinath helipad for 45 minutes of holy darshan and rituals. Fly around the Mustang red canyons before returning to Pokhara by 10:00 AM.',
        meals: 'Champagne Breakfast at High Altitude Lodge',
        stay: 'Same-day completion in Pokhara'
      }
    ],
    inclusions: [
      'Helicopter flight with experienced high-altitude captain',
      '45-minute ground landing at Muktinath helipad for darshan',
      'VIP assistance for pooja and holy rituals at Muktinath temple',
      'Luxury private car pickup & drop from Pokhara Lakeside hotel',
      'National park permits and airport passenger service fees'
    ],
    exclusions: [
      'Personal pooja offerings or priest dakshina',
      'Gratuities for crew'
    ],
    highlights: [
      'Touch the holy soil of Muktinath and return to Pokhara in time for brunch',
      'Fly eye-level with Annapurna I, Machhapuchhre, and Dhaulagiri',
      'Perfect for senior family members and travelers with limited time'
    ]
  }
];

export const OFFICE_INFO = {
  name: 'TripSathi Travels & Expeditions Pvt. Ltd.',
  tagline: 'Your Gateway to Sikles & Mustang Adventures',
  license: 'Govt. Reg. No: 184920/074/075 | TAAN & NTB Approved',
  address: 'Lakeside Marg, Street No. 6 (Near Barahi Temple), Pokhara-6, Gandaki, Nepal',
  phone: '+977 61-464820',
  mobile: '+977 9828875551',
  whatsapp: '+977 9828875551',
  email: 'hello@tripsathi.com.np',
  openingHours: 'Sunday – Saturday: 7:00 AM – 9:00 PM (NPT)',
  fleet: 'Toyota Land Cruiser Prado, Mahindra Scorpio 4x4, Toyota Hilux, Hiace VIP Vans, Airbus H125 Helicopters'
};

export const REVIEWS = [
  {
    id: 1,
    name: 'Bikash Shrestha',
    location: 'Kathmandu, Nepal',
    tour: 'Kapuche Glacier Lake & Sikles (3D/2N)',
    rating: 5,
    date: 'November 2026',
    comment: 'हाम्रो कलेज साथीहरूको ग्रुप सिकलेस र कपुचे गएका थियौं। पोखराबाट बोलेरो स्कोर्पियो ड्राइभर दाइ र गाइड यति सहयोगी हुनुहुन्थ्यो कि केही दुःख भएन। कपुचेको ताल साच्चिकै स्वर्ग जस्तो रहेछ। नेपालीहरूका लागि यति राम्रो प्याकेज अरु कतै छैन!',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop'
  },
  {
    id: 2,
    name: 'Sarah & Liam Miller',
    location: 'Melbourne, Australia',
    tour: 'Upper Mustang 4WD Expedition (7D/6N)',
    rating: 5,
    date: 'October 2026',
    comment: 'The team handled our Upper Mustang $500 RAP permits seamlessly within 24 hours. Driving into Lo Manthang felt like entering another century. Our driver Mingma and guide Tenzing were absolute pros on the high-altitude dirt trails. Best travel agency in Pokhara!',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop'
  },
  {
    id: 3,
    name: 'Dr. Aarav Gurung',
    location: 'Pokhara / UK',
    tour: 'Kori Danda Wilderness High Trek (5D)',
    rating: 5,
    date: 'November 2026',
    comment: 'Being of Gurung heritage, I wanted to experience my ancestral homeland Sikles and push up to Kori. Standing at 3,800m with Annapurna II right above our heads at sunset was emotional. Flawless hospitality and warm homestays.',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop'
  },
  {
    id: 4,
    name: 'Elena Rostova',
    location: 'Frankfurt, Germany',
    tour: 'Lower Mustang & Muktinath 4WD (4D)',
    rating: 5,
    date: 'October 2026',
    comment: 'The contrast between green Pokhara and the desert canyon of Kagbeni and Muktinath is mind-blowing. The Scorpio jeep was very comfortable and the apple pie in Marpha was unforgettable. Highly recommend!',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop'
  }
];

export const FAQS = [
  {
    question: 'What is the difference between Nepalese and Foreigner tour packages?',
    answer: 'Nepal Government regulations require foreign nationals to obtain specialized immigration permits. For Upper Mustang, foreigners require a Restricted Area Permit (RAP) costing $500 USD per person for 10 days, accompanied by a mandatory certified guide, plus an ACAP permit ($30 USD). Nepalese citizens do not require the $500 RAP permit, making domestic pricing substantially lower. We clearly segregate and handle all official paperwork for both domestic and international travelers.'
  },
  {
    question: 'How difficult is the trek to Kapuche Glacier Lake in Sikles?',
    answer: 'The trek to Kapuche Lake is moderate and accessible to anyone with average physical fitness. From Sikles, it is a gradual 4 to 5-hour walk through the Hugu river basin. Because Kapuche is at just 2,450 meters (the lowest glacier lake in the world), there is minimal risk of acute mountain sickness (AMS), making it ideal for beginners and families.'
  },
  {
    question: 'Can we visit Mustang by 4WD Jeep without trekking?',
    answer: 'Yes! Both Lower Mustang (Jomsom, Marpha, Muktinath) and Upper Mustang (Lo Manthang, Chhoser Caves, Korala Border) are fully accessible by our rugged 4WD Mahindra Scorpio and Toyota Hilux fleet. This allows pilgrims, seniors, and travelers with busy schedules to enjoy the Himalayan canyons and medieval palaces in total comfort.'
  },
  {
    question: 'When is the best season to visit Sikles and Mustang?',
    answer: 'Mustang lies in the Himalayan rain-shadow beyond the Annapurna range, meaning it is dry and wonderful even during the monsoon months (June to September), as well as spring and autumn. Sikles is splendid year-round, with March–May showcasing blooming wild rhododendrons and October–December offering the clearest mountain views.'
  },
  {
    question: 'Where is your office located in Pokhara?',
    answer: 'Our main expedition office is centrally located at Lakeside Marg, Street No. 6 (just a 2-minute walk from Barahi Temple and Phewa Lake shore). We provide complimentary hotel pickups throughout the Pokhara Lakeside and Damside area.'
  }
];
