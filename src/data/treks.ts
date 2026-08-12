import { ImageCategory } from "@/lib/image";

export type TrekDifficulty =
  | "Easy-Moderate"
  | "Moderate"
  | "Challenging"
  | "Strenuous"
  | "Extreme";

export interface ItineraryDay {
  day: number;
  title: string;
  altitude: string;
  distance: string;
  description: string;
  mealPlan: string;
  stayType: string;
}

export interface TrekFAQ {
  question: string;
  answer: string;
}

export interface PackingCategory {
  category: string;
  items: string[];
}

export interface Trek {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  location: string;
  region: string;
  category: "Trek" | "Expedition" | "Alpine Meadow" | "High Pass";
  duration: string;
  durationDays: number;
  maxAltitude: string;
  maxAltitudeFt: string;
  difficulty: TrekDifficulty;
  bestSeason: string;
  startingPoint: string;
  price: number;
  originalPrice?: number;
  shortDescription: string;
  overview: string[];
  highlights: string[];
  itinerary: ItineraryDay[];
  includes: string[];
  excludes: string[];
  packingList: PackingCategory[];
  faq: TrekFAQ[];
  gallery: Array<{ category: ImageCategory; filename: string; caption?: string }>;
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
  heroImage: {
    category: ImageCategory;
    filename: string;
  };
  image: {
    category: ImageCategory;
    filename: string;
  };
  featured: boolean;
  rating: number;
  reviewCount: number;
  relatedSlugs: string[];
}

// Standard Himalayan Inclusions & Exclusions presets
const standardIncludes = [
  "Certified & Experienced Mountaineering Lead Guide and support staff",
  "High-altitude mountain rescue first-aid kit & portable oxygen cylinder",
  "4-season dome tents (2 persons per tent) & sub-zero sleeping bags (-10°C)",
  "All nutritious meals on trek (Breakfast, Lunch, High Tea, Dinner)",
  "Forest department permits, national park entry fees & sanctuary permits",
  "Kitchen tent, dining tent, toilet tents & camping equipment",
  "Porters / Mules for carrying common group & kitchen gear",
];

const standardExclusions = [
  "Transport from Dehradun/Rishikesh to Uttarkashi/Gangotri base camp",
  "Personal backpack carrying porter charges (available on request)",
  "Personal clothing, trekking shoes & personal medical prescription",
  "Unforeseen emergency evacuation or medical insurance cost",
  "Gst or personal expenses during transit",
];

const standardPackingList: PackingCategory[] = [
  {
    category: "Clothing & Layers",
    items: [
      "2-3 Quick-dry full sleeve trek t-shirts",
      "1 Fleece jacket or warm woollen sweater",
      "1 Down feather jacket (-10°C rated)",
      "2 Water-resistant trekking pants",
      "Thermal inner wear (top & bottom)",
      "Rain poncho or waterproof jacket + pants",
    ],
  },
  {
    category: "Footwear & Accessories",
    items: [
      "High-ankle waterproof trekking shoes with solid grip",
      "3-4 pairs of synthetic trek socks + 1 woollen pair",
      "Sun cap / wide brim hat + Woollen beanie cap",
      "Waterproof padded gloves + fleece gloves",
      "UV protection sunglasses (Category 3/4)",
    ],
  },
  {
    category: "Gear & Personal Care",
    items: [
      "50-60L Trekking Backpack with rain cover",
      "Pair of adjustable trekking poles",
      "Headlamp or LED torch with extra batteries",
      "2 Water bottles (1L each) or hydration bladder",
      "Personal toiletries, sunblock (SPF 50+) & lip balm",
    ],
  },
];

export const treksData: Trek[] = [
  {
    id: "gaumukh-tapovan",
    slug: "gaumukh-tapovan-trek",
    title: "Gaumukh Tapovan Trek",
    subtitle: "Source of the Ganges & Shivling Meadow Base",
    location: "Gangotri National Park",
    region: "Uttarkashi, Uttarakhand",
    category: "Trek",
    duration: "6 Days / 5 Nights",
    durationDays: 6,
    maxAltitude: "4,463 m",
    maxAltitudeFt: "14,640 ft",
    difficulty: "Challenging",
    bestSeason: "May – Jun, Sep – Nov",
    startingPoint: "Gangotri Temple, Uttarkashi",
    price: 14500,
    originalPrice: 16800,
    shortDescription:
      "Journey to the holy origin of the Bhagirathi River at Gaumukh Glacier and cross over to the high-alpine meadow of Tapovan directly beneath Mount Shivling.",
    overview: [
      "The Gaumukh Tapovan Trek is one of the most legendary high-altitude journeys in the Indian Himalayas. Starting from the holy town of Gangotri (3,048m), the trail meanders along the roaring Bhagirathi River into the sacred Gangotri National Park.",
      "The trail leads to Chirbasa and Bhojbasa before reaching Gaumukh — the snout of the Gangotri Glacier where the holy River Ganges originates. From Gaumukh, a thrilling scramble over glacial moraine and steep granite ledges brings you to Tapovan.",
      "Tapovan is a vast high-altitude alpine meadow (4,463m) offering front-row vistas of Mount Shivling (6,543m), often referred to as the Matterhorn of India, alongside the formidable Bhagirathi I, II, and III peaks.",
    ],
    highlights: [
      "Front-row views of Mt. Shivling & Bhagirathi Sisters",
      "Witness Gaumukh Glacier ice cave — the source of Ganges",
      "Camp on high-altitude alpine meadows of Tapovan",
      "Spot rare Himalayan fauna including Bharal (Blue Sheep)",
    ],
    itinerary: [
      {
        day: 1,
        title: "Drive from Rishikesh/Dehradun to Gangotri",
        altitude: "3,048 m / 10,000 ft",
        distance: "240 km drive (approx 8-9 hrs)",
        description:
          "Scenic drive along the Bhagirathi River through Uttarkashi and Harsil valley. Arrive at Gangotri, check-in to guesthouse, evening evening prayer at Gangotri Temple for acclimatization.",
        mealPlan: "Dinner included",
        stayType: "Guesthouse / Homestay",
      },
      {
        day: 2,
        title: "Trek from Gangotri to Chirbasa to Bhojbasa",
        altitude: "3,775 m / 12,385 ft",
        distance: "14 km trek (approx 6-7 hrs)",
        description:
          "Enter Gangotri National Park checkpoint at Kankhu. Walk through birch (Bhojpatra) and pine forests with initial views of Sudarshan Parbat. Reach Bhojbasa camp by afternoon.",
        mealPlan: "Breakfast, Lunch, Evening Snacks, Dinner",
        stayType: "Dome Tents",
      },
      {
        day: 3,
        title: "Trek from Bhojbasa to Gaumukh to Tapovan",
        altitude: "4,463 m / 14,640 ft",
        distance: "9 km trek (approx 6-7 hrs)",
        description:
          "Trek to Gaumukh snout to see the ice cave. Cross Akash Ganga and ascend the steep Akash Ganga ridge onto the golden alpine grasslands of Tapovan directly beneath Mt. Shivling.",
        mealPlan: "Breakfast, Packed Lunch, Evening Snacks, Dinner",
        stayType: "Dome Tents at Tapovan",
      },
      {
        day: 4,
        title: "Exploration Day at Tapovan / Neelatal",
        altitude: "4,463 m / 14,640 ft",
        distance: "4-5 km exploratory walk",
        description:
          "Rest and exploration day. Early morning sunrise over Shivling and Meru peaks. Walk to Neelatal lake and explore high-altitude sadhu caves at Tapovan.",
        mealPlan: "Breakfast, Hot Lunch, Evening Tea, Dinner",
        stayType: "Dome Tents at Tapovan",
      },
      {
        day: 5,
        title: "Trek from Tapovan back to Bhojbasa to Chirbasa",
        altitude: "3,600 m / 11,800 ft",
        distance: "13 km downhill trek (approx 5-6 hrs)",
        description:
          "Descend carefully down Akash Ganga boulder section, cross Gaumukh glacier, and descend to Chirbasa camping ground for overnight stay.",
        mealPlan: "Breakfast, Packed Lunch, Evening Tea, Dinner",
        stayType: "Dome Tents at Chirbasa",
      },
      {
        day: 6,
        title: "Trek from Chirbasa to Gangotri & Drive to Uttarkashi",
        altitude: "1,158 m / 3,800 ft (Uttarkashi)",
        distance: "9 km trek + 95 km drive",
        description:
          "Easy morning trek back to Gangotri town. Board vehicle for return drive to Uttarkashi HQ or Rishikesh. Trip concludes.",
        mealPlan: "Breakfast included",
        stayType: "N/A",
      },
    ],
    includes: standardIncludes,
    excludes: standardExclusions,
    packingList: standardPackingList,
    faq: [
      {
        question: "Is Gaumukh Tapovan trek difficult?",
        answer:
          "It is rated as Challenging due to high altitude (4,463m) and the steep boulder climb from Gaumukh to Tapovan. Good cardiovascular fitness and prior trek experience are recommended.",
      },
      {
        question: "Are forest permits mandatory?",
        answer:
          "Yes, Gangotri National Park permits are strictly capped per day by the Uttarakhand Forest Department. We handle all permit paperwork for registered trekkers.",
      },
      {
        question: "What is the best time to do Gaumukh Tapovan?",
        answer:
          "May to June before monsoon, and September to November post-monsoon offer the clearest mountain views and pleasant trek weather.",
      },
    ],
    gallery: [
      { category: "hero", filename: "himalayan-summit", caption: "Shivling sunrise at Tapovan" },
      { category: "treks", filename: "gaumukh-tapovan", caption: "Gaumukh Glacier ice cave" },
      { category: "gallery", filename: "gangotri-sanctuary", caption: "Gangotri valley trail" },
    ],
    seo: {
      title: "Gaumukh Tapovan Trek | Source of Ganges & Mt. Shivling Expedition",
      description:
        "Book authentic Gaumukh Tapovan trek with certified Uttarkashi guides. 6 Days high altitude trek to Gaumukh Glacier snout and Tapovan alpine meadow.",
      keywords: [
        "Gaumukh Tapovan Trek",
        "Source of Ganges Trek",
        "Tapovan Mt Shivling",
        "Gangotri National Park Trek",
        "Uttarkashi Trekking Company",
      ],
    },
    heroImage: { category: "hero", filename: "himalayan-summit" },
    image: { category: "treks", filename: "gaumukh-tapovan" },
    featured: true,
    rating: 4.9,
    reviewCount: 142,
    relatedSlugs: ["kedartal-trek", "nandanvan-vasuki-tal", "dayara-bugyal-trek"],
  },
  {
    id: "kedartal",
    slug: "kedartal-trek",
    title: "Kedartal Trek",
    subtitle: "Emerald Glacial Lake of Lord Shiva",
    location: "Gangotri Region",
    region: "Uttarkashi, Uttarakhand",
    category: "Trek",
    duration: "7 Days / 6 Nights",
    durationDays: 7,
    maxAltitude: "4,750 m",
    maxAltitudeFt: "15,580 ft",
    difficulty: "Strenuous",
    bestSeason: "May – Jun, Sep – Oct",
    startingPoint: "Gangotri Temple, Uttarkashi",
    price: 16800,
    originalPrice: 19500,
    shortDescription:
      "A thrilling high-altitude trail leading to pristine glacial waters reflecting Thalay Sagar, Bhrigupanth, and Jogin peaks in utter solitude.",
    overview: [
      "Kedartal, also known as Shiva's Lake, is an emerald high-altitude glacial body perched at 4,750 meters in the shadow of Mount Thalay Sagar (6,904m) and Mount Bhrigupanth.",
      "Unlike the popular Gaumukh trail, the Kedartal trek branches off immediately from Gangotri into the steep Kedar Ganga gorge. The path is narrow, rugged, and demands sure-footedness on boulder scree and rocky ridges.",
      "Reaching the crystal waters of Kedartal rewards trekkers with one of the most imposing mountain amphitheatres in Asia, with the sheer granite face of Thalay Sagar towering almost 2,200 meters directly above the campsite.",
    ],
    highlights: [
      "Crystal clear glacial lake reflecting Mt. Thalay Sagar",
      "Steep glacial moraine & Kedar Ganga gorge trek",
      "Spectacular sunset reflection over Mt. Bhrigupanth & Jogin peaks",
      "Pristine alpine solitude away from crowded commercial trails",
    ],
    itinerary: [
      {
        day: 1,
        title: "Drive from Dehradun to Gangotri",
        altitude: "3,048 m / 10,000 ft",
        distance: "240 km drive (approx 8 hrs)",
        description: "Arrive at Gangotri, check-in at guesthouse. Acclimatization walk around Gangotri temple ghats.",
        mealPlan: "Dinner included",
        stayType: "Guesthouse",
      },
      {
        day: 2,
        title: "Trek from Gangotri to Bhoj Kharak",
        altitude: "3,780 m / 12,400 ft",
        distance: "8 km trek (approx 5-6 hrs)",
        description: "Steep ascent through birch forests following Kedar Ganga stream. Cross Spider Wall stretch carefully.",
        mealPlan: "Breakfast, Packed Lunch, Dinner",
        stayType: "Dome Tents at Bhoj Kharak",
      },
      {
        day: 3,
        title: "Trek from Bhoj Kharak to Kedar Kharak",
        altitude: "4,270 m / 14,000 ft",
        distance: "5 km trek (approx 4-5 hrs)",
        description: "Ascend above tree line into high alpine meadows. Spot blue sheep grazing along moraine slopes.",
        mealPlan: "Breakfast, Lunch, Dinner",
        stayType: "Dome Tents at Kedar Kharak",
      },
      {
        day: 4,
        title: "Trek from Kedar Kharak to Kedartal Lake",
        altitude: "4,750 m / 15,580 ft",
        distance: "5 km trek (approx 4-5 hrs)",
        description: "Cross glacial moraine and boulder ridges to reach Kedartal. Camp by the emerald glacial lake.",
        mealPlan: "Breakfast, Hot Lunch, Dinner",
        stayType: "Dome Tents at Kedartal",
      },
      {
        day: 5,
        title: "Exploration & Photography around Kedartal",
        altitude: "4,750 m / 15,580 ft",
        distance: "3-4 km exploratory walk",
        description: "Early morning mirror reflections on Kedartal. Walk towards Thalay Sagar glacier base.",
        mealPlan: "Breakfast, Lunch, Dinner",
        stayType: "Dome Tents at Kedartal",
      },
      {
        day: 6,
        title: "Trek from Kedartal back to Gangotri",
        altitude: "3,048 m / 10,000 ft",
        distance: "18 km descend (approx 7-8 hrs)",
        description: "Long downhill trek back along Kedar Ganga to Gangotri. Celebration dinner.",
        mealPlan: "Breakfast, Packed Lunch, Dinner",
        stayType: "Guesthouse at Gangotri",
      },
      {
        day: 7,
        title: "Drive from Gangotri to Rishikesh / Dehradun",
        altitude: "N/A",
        distance: "240 km drive",
        description: "Morning departure from Gangotri back to Rishikesh. Tour concludes.",
        mealPlan: "Breakfast included",
        stayType: "N/A",
      },
    ],
    includes: standardIncludes,
    excludes: standardExclusions,
    packingList: standardPackingList,
    faq: [
      {
        question: "How difficult is the Spider Wall on Kedartal trail?",
        answer:
          "Spider Wall is a narrow 50-meter rocky ledge along Kedar Ganga gorge. Our guides fix safety ropes and assist every trekker through this section safely.",
      },
      {
        question: "What temperature can I expect at Kedartal campsite?",
        answer:
          "Night temperatures at Kedartal (4,750m) regularly drop to -5°C to -10°C in May and October. We provide sub-zero sleeping bags and warm liners.",
      },
    ],
    gallery: [
      { category: "treks", filename: "kedartal", caption: "Kedartal emerald waters" },
      { category: "hero", filename: "himalayan-summit", caption: "Thalay Sagar reflections" },
    ],
    seo: {
      title: "Kedartal Trek | Glacial Lake of Thalay Sagar & Bhrigupanth",
      description:
        "7 Days strenuous trek to Kedartal emerald lake (4,750m) in Uttarkashi. Certified guide team, full camp gear, and safety equipment included.",
      keywords: ["Kedartal Trek", "Thalay Sagar Lake", "High Altitude Glacial Trek", "Uttarkashi Treks"],
    },
    heroImage: { category: "treks", filename: "kedartal" },
    image: { category: "treks", filename: "kedartal" },
    featured: true,
    rating: 4.95,
    reviewCount: 98,
    relatedSlugs: ["gaumukh-tapovan-trek", "nandanvan-vasuki-tal"],
  },
  {
    id: "dayara-bugyal",
    slug: "dayara-bugyal-trek",
    title: "Dayara Bugyal Trek",
    subtitle: "Endless Rolling Himalayan Meadows",
    location: "Raithal Valley",
    region: "Uttarkashi, Uttarakhand",
    category: "Alpine Meadow",
    duration: "4 Days / 3 Nights",
    durationDays: 4,
    maxAltitude: "3,750 m",
    maxAltitudeFt: "12,300 ft",
    difficulty: "Easy-Moderate",
    bestSeason: "Round the Year (Snow Trek in Winter)",
    startingPoint: "Raithal Village, Uttarkashi",
    price: 8500,
    originalPrice: 9900,
    shortDescription:
      "One of India's most expansive alpine meadows offering panoramic vistas of Bandarpoonch, Kalanag, and Srikanth peaks.",
    overview: [
      "Dayara Bugyal is widely regarded as one of the two most beautiful alpine meadows in India. Spanning over 28 square kilometers of lush velvet grasslands at 3,750m, it offers breathtaking 360-degree views of the Greater Himalayas.",
      "The trek starts from the heritage Garhwali village of Raithal, winding gently through thick oak, maple, and rhododendron forests before opening into rolling meadows.",
      "In summer, Dayara is blanketed in wild mountain wildflowers; in winter (December to March), it transforms into a snow-covered wonderland ideal for beginner winter treks and skiing.",
    ],
    highlights: [
      "Endless green alpine meadows in summer, snow slopes in winter",
      "Panoramic 360-degree view of Bandarpoonch & Kalanag peaks",
      "Authentic Garhwali village homestay experience at Raithal",
      "Perfect family & beginner trek with comfortable gradient",
    ],
    itinerary: [
      {
        day: 1,
        title: "Drive from Dehradun to Raithal Base Village",
        altitude: "2,200 m / 7,200 ft",
        distance: "180 km drive (approx 6-7 hrs)",
        description: "Drive along Uttarkashi highway to Raithal village. Explore traditional 5-story Garhwali wooden architecture.",
        mealPlan: "Dinner included",
        stayType: "Homestay / Guest House",
      },
      {
        day: 2,
        title: "Trek from Raithal to Gui Campsite",
        altitude: "2,970 m / 9,750 ft",
        distance: "5 km trek (approx 4 hrs)",
        description: "Gentle climb through oak and rhododendron forest. Reach Gui campsite with small alpine pond.",
        mealPlan: "Breakfast, Lunch, Dinner",
        stayType: "Dome Tents at Gui",
      },
      {
        day: 3,
        title: "Trek from Gui to Dayara Bugyal Top & Back to Gui",
        altitude: "3,750 m / 12,300 ft",
        distance: "7 km round trek (approx 5 hrs)",
        description: "Emerge onto the endless Dayara meadows. Climb to Bakaria Top for panoramic peak views of Bandarpoonch.",
        mealPlan: "Breakfast, Hot Lunch, Dinner",
        stayType: "Dome Tents at Gui",
      },
      {
        day: 4,
        title: "Trek from Gui to Raithal & Drive to Dehradun",
        altitude: "2,200 m / 7,200 ft",
        distance: "5 km descend + 180 km drive",
        description: "Descend back to Raithal village. Board vehicle for return drive to Dehradun/Rishikesh.",
        mealPlan: "Breakfast included",
        stayType: "N/A",
      },
    ],
    includes: standardIncludes,
    excludes: standardExclusions,
    packingList: standardPackingList,
    faq: [
      {
        question: "Is Dayara Bugyal suitable for beginners?",
        answer:
          "Yes! Dayara Bugyal is one of the best introductory Himalayan treks for beginners, kids, and families due to its gradual ascent.",
      },
      {
        question: "Can we trek Dayara Bugyal in winter?",
        answer:
          "Absoluty! From December to March, Dayara turns into a magical snow meadow. Microspikes and warm gaiters are provided.",
      },
    ],
    gallery: [
      { category: "treks", filename: "dayara-bugyal", caption: "Dayara alpine meadows" },
      { category: "gallery", filename: "gangotri-sanctuary", caption: "Bandarpoonch peak view" },
    ],
    seo: {
      title: "Dayara Bugyal Trek | Himalayan Snow & Alpine Meadow Trek",
      description:
        "Book 4 Days Dayara Bugyal trek starting from Raithal, Uttarkashi. Stunning views of Bandarpoonch peak and lush alpine grasslands.",
      keywords: ["Dayara Bugyal Trek", "Uttarkashi Meadow Trek", "Winter Snow Trek India", "Bandarpoonch Peak View"],
    },
    heroImage: { category: "treks", filename: "dayara-bugyal" },
    image: { category: "treks", filename: "dayara-bugyal" },
    featured: true,
    rating: 4.85,
    reviewCount: 215,
    relatedSlugs: ["kyarkoti-trek", "gaumukh-tapovan-trek"],
  },
  {
    id: "nandanvan-vasuki-tal",
    slug: "nandanvan-vasuki-tal",
    title: "Nandanvan Vasuki Tal",
    subtitle: "High Altitude Glacial Wilderness Crossing",
    location: "Gangotri Glacier Complex",
    region: "Uttarkashi, Uttarakhand",
    category: "High Pass",
    duration: "8 Days / 7 Nights",
    durationDays: 8,
    maxAltitude: "4,880 m",
    maxAltitudeFt: "16,010 ft",
    difficulty: "Strenuous",
    bestSeason: "May – Jun, Sep – Oct",
    startingPoint: "Gangotri Temple, Uttarkashi",
    price: 21500,
    originalPrice: 24500,
    shortDescription:
      "Traverse the massive Gangotri and Chaturangi glaciers to reach the mysterious high lake of Vasuki Tal surrounded by vertical rock monoliths.",
    overview: [
      "Nandanvan & Vasuki Tal trek is an elite glacial route taking trekkers deep into the heart of the Garhwal Himalayas beyond Tapovan.",
      "After camping at the fertile high meadow of Nandanvan (4,340m), the trail negotiates the active moraine of the Chaturangi Glacier to reach Vasuki Tal (4,880m).",
      "Vasuki Tal is a pristine, crystal lake flanked by Mt. Vasuki Parbat and Mt. Bhagirathi. It also serves as the base camp for mountaineering expeditions aiming for Mt. Satopanth.",
    ],
    highlights: [
      "Navigate Chaturangi & Gangotri glacial moraines",
      "Camp at high meadow of Nandanvan below Bhagirathi peaks",
      "Spectacular view of Mt. Meru, Shivling & Vasuki Parbat",
      "Base camp site for Mt. Satopanth mountaineers",
    ],
    itinerary: [
      {
        day: 1,
        title: "Drive from Dehradun to Gangotri",
        altitude: "3,048 m",
        distance: "240 km drive",
        description: "Reach Gangotri town, acclimatization walk.",
        mealPlan: "Dinner",
        stayType: "Guesthouse",
      },
      {
        day: 2,
        title: "Trek Gangotri to Bhojbasa",
        altitude: "3,775 m",
        distance: "14 km trek",
        description: "Trek through Gangotri National Park.",
        mealPlan: "All Meals",
        stayType: "Tents",
      },
      {
        day: 3,
        title: "Trek Bhojbasa to Gaumukh to Nandanvan",
        altitude: "4,340 m",
        distance: "12 km trek",
        description: "Cross Gaumukh glacier and climb to Nandanvan plateau.",
        mealPlan: "All Meals",
        stayType: "Tents at Nandanvan",
      },
      {
        day: 4,
        title: "Trek Nandanvan to Vasuki Tal",
        altitude: "4,880 m",
        distance: "6 km trek along Chaturangi glacier",
        description: "Navigate Chaturangi moraine to reach Vasuki Tal lake.",
        mealPlan: "All Meals",
        stayType: "Tents at Vasuki Tal",
      },
      {
        day: 5,
        title: "Exploration & Rest at Vasuki Tal",
        altitude: "4,880 m",
        distance: "Rest & photography day",
        description: "Explore Satopanth glacier base camp area.",
        mealPlan: "All Meals",
        stayType: "Tents at Vasuki Tal",
      },
      {
        day: 6,
        title: "Trek Vasuki Tal back to Nandanvan",
        altitude: "4,340 m",
        distance: "6 km descend",
        description: "Return trek across Chaturangi glacier.",
        mealPlan: "All Meals",
        stayType: "Tents at Nandanvan",
      },
      {
        day: 7,
        title: "Trek Nandanvan to Chirbasa",
        altitude: "3,600 m",
        distance: "14 km descend",
        description: "Descend back via Gaumukh snout.",
        mealPlan: "All Meals",
        stayType: "Tents at Chirbasa",
      },
      {
        day: 8,
        title: "Trek Chirbasa to Gangotri & Drive to Uttarkashi",
        altitude: "3,048 m",
        distance: "9 km trek + drive",
        description: "Return to Gangotri and drive to Uttarkashi.",
        mealPlan: "Breakfast",
        stayType: "N/A",
      },
    ],
    includes: standardIncludes,
    excludes: standardExclusions,
    packingList: standardPackingList,
    faq: [
      {
        question: "Is crampon/microspike required for Vasuki Tal?",
        answer:
          "Depending on snow season, microspikes and gaiters are required to navigate Chaturangi glacier moraines. All technical equipment is provided.",
      },
    ],
    gallery: [
      { category: "treks", filename: "nandanvan-vasukital", caption: "Vasuki Tal Lake" },
    ],
    seo: {
      title: "Nandanvan Vasuki Tal Trek | Chaturangi Glacier & Satopanth Base",
      description:
        "8 Days high altitude expedition trek to Vasuki Tal (4,880m) in Gangotri. Expert Uttarkashi mountaineering guides and safety backup.",
      keywords: ["Vasuki Tal Trek", "Nandanvan Trek", "Chaturangi Glacier", "Satopanth Base Camp"],
    },
    heroImage: { category: "treks", filename: "nandanvan-vasukital" },
    image: { category: "treks", filename: "nandanvan-vasukital" },
    featured: false,
    rating: 4.9,
    reviewCount: 64,
    relatedSlugs: ["gaumukh-tapovan-trek", "kedartal-trek"],
  },
  {
    id: "audens-col",
    slug: "audens-col-expedition",
    title: "Auden’s Col Expedition",
    subtitle: "The Ultimate Technical High Pass of Garhwal",
    location: "Gangotri to Kedarnath",
    region: "Uttarkashi - Rudraprayag, Uttarakhand",
    category: "Expedition",
    duration: "14 Days / 13 Nights",
    durationDays: 14,
    maxAltitude: "5,490 m",
    maxAltitudeFt: "18,010 ft",
    difficulty: "Extreme",
    bestSeason: "Late May – Jun, Sep",
    startingPoint: "Gangotri Temple, Uttarkashi",
    price: 48000,
    originalPrice: 55000,
    shortDescription:
      "Connect the Gangotri and Kedarnath valleys across crevassed glaciers, ice walls, and high-altitude col passes for veteran mountaineers.",
    overview: [
      "Named after John Bicknell Auden who discovered it in 1939, Auden's Col (5,490m) is one of the most dangerous and challenging high pass expeditions in the Indian Himalayas.",
      "The route connects the holy valley of Gangotri to the sacred shrine of Kedarnath across the heavily crevassed Khatling Glacier and Jogin Glacier icefalls.",
      "This expedition requires technical mountaineering equipment including fixed ropes, ice axes, crampons, and elite lead climbers certified by Nehru Institute of Mountaineering (NIM) Uttarkashi.",
    ],
    highlights: [
      "Technical rope work & 50-degree ice wall negotiation",
      "Traverse heavily crevassed Khatling Glacier icefall",
      "Connect Gangotri Sanctuary directly to sacred Kedarnath",
      "Led by NIM certified mountaineering instructors",
    ],
    itinerary: [
      {
        day: 1,
        title: "Drive Dehradun to Gangotri",
        altitude: "3,048 m",
        distance: "240 km drive",
        description: "Gear inspection & briefing at Gangotri base.",
        mealPlan: "Dinner",
        stayType: "Guesthouse",
      },
      {
        day: 2,
        title: "Trek Gangotri to Nala Camp",
        altitude: "3,750 m",
        distance: "8 km trek",
        description: "Ascend along Rudugaira Nala gorge.",
        mealPlan: "All Meals",
        stayType: "Tents",
      },
      {
        day: 3,
        title: "Trek Nala Camp to Rudugaira Base Camp",
        altitude: "4,350 m",
        distance: "7 km trek",
        description: "Reach Rudugaira base camp facing Gangotri III peak.",
        mealPlan: "All Meals",
        stayType: "Tents",
      },
      {
        day: 4,
        title: "Acclimatization & Technical Training Day",
        altitude: "4,350 m",
        distance: "Training day",
        description: "Fixed rope, harness, and crampon practice on ice slopes.",
        mealPlan: "All Meals",
        stayType: "Tents",
      },
      {
        day: 5,
        title: "Trek Rudugaira to Auden's Col High Camp",
        altitude: "4,800 m",
        distance: "6 km trek",
        description: "Climb onto snow moraine below Auden's Col pass.",
        mealPlan: "All Meals",
        stayType: "Tents on Snow",
      },
      {
        day: 6,
        title: "Cross Auden's Col (5,490m) to Khatling Glacier",
        altitude: "5,490 m",
        distance: "10 km technical trek",
        description: "Summit Auden's Col pass using fixed ropes. Descend ice wall onto Khatling glacier.",
        mealPlan: "All Meals",
        stayType: "Tents on Glacier",
      },
      {
        day: 7,
        title: "Trek Khatling Glacier to Waterfall Camp",
        altitude: "4,200 m",
        distance: "8 km icefall traverse",
        description: "Navigate complex glacier crevasses.",
        mealPlan: "All Meals",
        stayType: "Tents",
      },
      {
        day: 8,
        title: "Trek to Chowki Meadow",
        altitude: "3,500 m",
        distance: "11 km trek",
        description: "Descend into green meadows of Chowki.",
        mealPlan: "All Meals",
        stayType: "Tents",
      },
      {
        day: 9,
        title: "Trek Chowki to Masar Tal",
        altitude: "4,670 m",
        distance: "8 km ascent",
        description: "Trek to high-altitude Masar Tal lake.",
        mealPlan: "All Meals",
        stayType: "Tents",
      },
      {
        day: 10,
        title: "Cross Mayali Pass (5,300m) to Vasuki Tal",
        altitude: "5,300 m",
        distance: "12 km pass crossing",
        description: "Cross second high pass Mayali Col to Kedarnath Vasuki Tal.",
        mealPlan: "All Meals",
        stayType: "Tents",
      },
      {
        day: 11,
        title: "Trek Vasuki Tal to Kedarnath Shrine",
        altitude: "3,584 m",
        distance: "7 km descend",
        description: "Descend to holy temple town of Kedarnath. Evening darshan.",
        mealPlan: "All Meals",
        stayType: "Guesthouse at Kedarnath",
      },
      {
        day: 12,
        title: "Trek Kedarnath to Gaurikund & Drive to Guptkashi",
        altitude: "1,980 m",
        distance: "16 km downhill + drive",
        description: "Descend paved trail to Gaurikund.",
        mealPlan: "All Meals",
        stayType: "Hotel",
      },
      {
        day: 13,
        title: "Buffer / Reserve Day",
        altitude: "N/A",
        distance: "N/A",
        description: "Weather buffer day for glacier crossing.",
        mealPlan: "All Meals",
        stayType: "Hotel",
      },
      {
        day: 14,
        title: "Drive Guptkashi to Rishikesh/Dehradun",
        altitude: "N/A",
        distance: "210 km drive",
        description: "Return drive to Rishikesh. Expedition concludes.",
        mealPlan: "Breakfast",
        stayType: "N/A",
      },
    ],
    includes: standardIncludes,
    excludes: standardExclusions,
    packingList: standardPackingList,
    faq: [
      {
        question: "What qualifications are required for Auden's Col?",
        answer:
          "Trekkers must have prior high-altitude experience (above 4,500m) and basic familiarity with crampons and ice axes. Physical fitness screening is mandatory.",
      },
    ],
    gallery: [
      { category: "treks", filename: "audens-col", caption: "Auden's Col technical ridge" },
    ],
    seo: {
      title: "Auden's Col Expedition (5,490m) | Gangotri to Kedarnath Crossing",
      description:
        "14 Days extreme technical mountaineering pass crossing Auden's Col (5,490m) with NIM certified lead guides from Uttarkashi.",
      keywords: ["Audens Col Expedition", "Gangotri to Kedarnath Trek", "Khatling Glacier Trek", "Technical Himalayan Pass"],
    },
    heroImage: { category: "treks", filename: "audens-col" },
    image: { category: "treks", filename: "audens-col" },
    featured: false,
    rating: 5.0,
    reviewCount: 31,
    relatedSlugs: ["nandanvan-vasuki-tal", "kedartal-trek"],
  },
  {
    id: "kyarkoti",
    slug: "kyarkoti-trek",
    title: "Kyarkoti Trek",
    subtitle: "The Secret Alpine Valley of Harsil",
    location: "Harsil Valley",
    region: "Uttarkashi, Uttarakhand",
    category: "Alpine Meadow",
    duration: "6 Days / 5 Nights",
    durationDays: 6,
    maxAltitude: "4,100 m",
    maxAltitudeFt: "13,450 ft",
    difficulty: "Moderate",
    bestSeason: "May – Jun, Sep – Nov",
    startingPoint: "Harsil Valley, Uttarkashi",
    price: 13800,
    originalPrice: 15500,
    shortDescription:
      "Trek through pine forests, boulder fields, and pristine alpine pastures along the Kakora Nala originating near the Tibetan border region.",
    overview: [
      "Hidden deep inside the idyllic Harsil apple valley, the Kyarkoti Trek follows the Kakora Nala stream into untouched alpine pastures.",
      "Starting from the picturesque wooden village of Bagori, the trail meanders through dense pine and deodar forests before rising to boulder-strewn alpine pastures flanked by snow-covered peaks near the Nelang border region.",
      "Kyarkoti offers absolute tranquility, pristine water streams, and authentic Garhwali mountain culture away from crowded commercial trekking routes.",
    ],
    highlights: [
      "Hidden valley starting from Harsil apple orchards",
      "Unspoiled pine, cedar & birch forests",
      "High altitude Kyarkoti lake meadow",
      "Authentic Garhwali tribal village at Bagori",
    ],
    itinerary: [
      {
        day: 1,
        title: "Drive Dehradun to Harsil Valley",
        altitude: "2,620 m",
        distance: "215 km drive",
        description: "Drive through Uttarkashi to Harsil valley. Guesthouse check-in.",
        mealPlan: "Dinner",
        stayType: "Guesthouse at Harsil",
      },
      {
        day: 2,
        title: "Trek Harsil / Bagori to Kakora Nala Camp",
        altitude: "3,200 m",
        distance: "9 km trek",
        description: "Cross Bagori village and enter pine forest gorge.",
        mealPlan: "All Meals",
        stayType: "Tents",
      },
      {
        day: 3,
        title: "Trek Kakora Nala to Kyarkoti Base",
        altitude: "3,800 m",
        distance: "7 km trek",
        description: "Emerge above tree line onto boulder pastures.",
        mealPlan: "All Meals",
        stayType: "Tents",
      },
      {
        day: 4,
        title: "Trek to Kyarkoti Lake & High Meadow",
        altitude: "4,100 m",
        distance: "6 km round trek",
        description: "Explore high alpine lake and ridge views.",
        mealPlan: "All Meals",
        stayType: "Tents at Kyarkoti",
      },
      {
        day: 5,
        title: "Trek Kyarkoti back to Harsil",
        altitude: "2,620 m",
        distance: "16 km downhill trek",
        description: "Descend back to Harsil valley.",
        mealPlan: "All Meals",
        stayType: "Guesthouse",
      },
      {
        day: 6,
        title: "Drive Harsil to Dehradun",
        altitude: "N/A",
        distance: "215 km drive",
        description: "Return drive to Dehradun. Trip concludes.",
        mealPlan: "Breakfast",
        stayType: "N/A",
      },
    ],
    includes: standardIncludes,
    excludes: standardExclusions,
    packingList: standardPackingList,
    faq: [
      {
        question: "Where does the Kyarkoti trek start?",
        answer:
          "The trek starts from Bagori village in Harsil Valley, located 25 km before Gangotri in Uttarkashi district.",
      },
    ],
    gallery: [
      { category: "treks", filename: "kyarkoti", caption: "Kyarkoti secret alpine valley" },
    ],
    seo: {
      title: "Kyarkoti Trek | Harsil Valley Secret Alpine Meadow",
      description:
        "6 Days moderate trek to Kyarkoti (4,100m) in Harsil Valley, Uttarkashi. Pristine pine forests, alpine lakes, and local Garhwali culture.",
      keywords: ["Kyarkoti Trek", "Harsil Valley Trek", "Uttarkashi Secret Treks", "Bagori Village Trek"],
    },
    heroImage: { category: "treks", filename: "kyarkoti" },
    image: { category: "treks", filename: "kyarkoti" },
    featured: false,
    rating: 4.88,
    reviewCount: 47,
    relatedSlugs: ["dayara-bugyal-trek", "gaumukh-tapovan-trek"],
  },
];
