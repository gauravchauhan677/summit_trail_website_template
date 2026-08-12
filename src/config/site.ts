export interface NavItem {
  label: string;
  href: string;
  badge?: string;
}

export interface SiteConfig {
  company: {
    name: string;
    shortName: string;
    tagline: string;
    description: string;
    establishedYear: number;
    baseLocation: string;
    region: string;
    address: {
      street: string;
      city: string;
      state: string;
      country: string;
      postalCode: string;
    };
  };
  contact: {
    phone: string;
    phoneFormatted: string;
    whatsapp: string;
    whatsappFormatted: string;
    email: string;
    supportEmail: string;
    workingHours: string;
  };
  socials: {
    instagram: string;
    facebook: string;
    youtube: string;
    tripadvisor?: string;
  };
  navigation: {
    main: NavItem[];
    footerColumn1: { title: string; links: NavItem[] };
    footerColumn2: { title: string; links: NavItem[] };
  };
  seo: {
    defaultTitle: string;
    titleTemplate: string;
    description: string;
    keywords: string[];
    siteUrl: string;
    ogImage: string;
    twitterHandle: string;
    author: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    titleHighlight: string;
    subtitle: string;
    ctaPrimary: { label: string; href: string };
    ctaSecondary: { label: string; href: string };
    stats: Array<{ value: string; label: string }>;
  };
  theme: {
    colors: {
      primary: string;
      secondary: string;
      accent: string;
      background: string;
      text: string;
      muted: string;
    };
    defaultMode: "light" | "dark";
  };
  logo: {
    path: string;
    alt: string;
    width: number;
    height: number;
    symbol: string;
  };
}

export const siteConfig: SiteConfig = {
  company: {
    name: "SummitTrail Treks & Expeditions",
    shortName: "SummitTrail",
    tagline: "Curated High-Altitude Expeditions & Himalayan Adventures",
    description:
      "Uttarkashi & Gangotri region's premier mountain guide service. Expertly crafted high-altitude treks, alpine expeditions, and sustainable wilderness journeys across the Greater Himalayas.",
    establishedYear: 2014,
    baseLocation: "Uttarkashi",
    region: "Gangotri & Garhwal Himalayas",
    address: {
      street: "Main Gangotri Highway, Near Bus Stand",
      city: "Uttarkashi",
      state: "Uttarakhand",
      country: "India",
      postalCode: "249193",
    },
  },

  contact: {
    phone: "+919876543210",
    phoneFormatted: "+91 98765 43210",
    whatsapp: "+919876543210",
    whatsappFormatted: "+91 98765 43210",
    email: "explore@summittrail.com",
    supportEmail: "support@summittrail.com",
    workingHours: "Mon - Sat: 8:00 AM - 8:00 PM IST",
  },

  socials: {
    instagram: "https://instagram.com/summittrail",
    facebook: "https://facebook.com/summittrail",
    youtube: "https://youtube.com/c/summittrail",
    tripadvisor: "https://tripadvisor.com",
  },

  navigation: {
    main: [
      { label: "Home", href: "/" },
      { label: "Treks", href: "/treks", badge: "Popular" },
      { label: "About Us", href: "/about" },
      { label: "Gallery", href: "/gallery" },
      { label: "Contact Us", href: "/contact" },
    ],
    footerColumn1: {
      title: "Popular Routes",
      links: [
        { label: "Gaumukh Tapovan Trek", href: "/treks/gaumukh-tapovan-trek" },
        { label: "Kedartal Trek", href: "/treks/kedartal-trek" },
        { label: "Dayara Bugyal Trek", href: "/treks/dayara-bugyal-trek" },
        { label: "Nandanvan Vasuki Tal", href: "/treks/nandanvan-vasuki-tal" },
        { label: "Auden’s Col Expedition", href: "/treks/audens-col-expedition" },
        { label: "Kyarkoti Trek", href: "/treks/kyarkoti-trek" },
      ],
    },
    footerColumn2: {
      title: "Quick Navigation",
      links: [
        { label: "All Himalayan Treks", href: "/treks" },
        { label: "Our Story & Heritage", href: "/about" },
        { label: "Photo & Video Gallery", href: "/gallery" },
        { label: "Contact & Expedition Desk", href: "/contact" },
        { label: "Uttarkashi HQ Office", href: "/contact" },
      ],
    },
  },

  seo: {
    defaultTitle: "SummitTrail | Himalayan Treks & High-Altitude Expeditions",
    titleTemplate: "%s | SummitTrail",
    description:
      "Premier trekking and expedition company based in Uttarkashi. Experience authentic Himalayan treks in Gangotri, Gaumukh Tapovan, Kedartal, and beyond with certified mountain guides.",
    keywords: [
      "Himalayan Treks",
      "Uttarkashi Trekking Company",
      "Gangotri Expeditions",
      "Kedartal Trek",
      "Gaumukh Tapovan Trek",
      "High Altitude Trekking India",
      "Certified Himalayan Guides",
      "Garhwal Treks",
    ],
    siteUrl: "https://summittrail.com",
    ogImage: "/og-image.jpg",
    twitterHandle: "@summittrail",
    author: "SummitTrail Treks",
  },

  hero: {
    eyebrow: "Uttarkashi & Gangotri Sanctuary",
    title: "Conquer Supreme",
    titleHighlight: "Himalayan Summits",
    subtitle:
      "Safety-first high-altitude expeditions, bespoke alpine treks, and sacred mountain trails led by Uttarkashi's most experienced native guides.",
    ctaPrimary: {
      label: "Explore Treks",
      href: "/treks",
    },
    ctaSecondary: {
      label: "Plan Custom Expedition",
      href: "/contact",
    },
    stats: [
      { value: "100%", label: "Certified Guides" },
      { value: "12+ Yrs", label: "Himalayan Experience" },
      { value: "10,000+", label: "Safe Trekkers" },
      { value: "4.9/5", label: "Trekker Rating" },
    ],
  },

  theme: {
    colors: {
      primary: "#0B1F33",
      secondary: "#1E5F74",
      accent: "#D9A441",
      background: "#F7F8FA",
      text: "#111827",
      muted: "#6B7280",
    },
    defaultMode: "light",
  },

  logo: {
    path: "/logo.svg",
    alt: "SummitTrail Himalayan Treks Logo",
    width: 180,
    height: 48,
    symbol: "▲",
  },
};
