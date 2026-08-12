export interface Feature {
  id: string;
  iconName: "ShieldCheck" | "Compass" | "Users" | "Leaf" | "Award" | "Zap";
  title: string;
  subtitle: string;
  description: string;
  badge?: string;
}

export const featuresData: Feature[] = [
  {
    id: "feature-native-guides",
    iconName: "Compass",
    title: "Native Uttarkashi Guides",
    subtitle: "Born & raised in Garhwal Himalayas",
    description:
      "Our team consists exclusively of certified mountain leaders born in the Uttarkashi & Gangotri valleys with unmatched route knowledge.",
    badge: "100% Native",
  },
  {
    id: "feature-safety-first",
    iconName: "ShieldCheck",
    title: "Strict High-Altitude Protocols",
    subtitle: "Medical & oxygen backup on every trail",
    description:
      "Pulse oximeter checks twice daily, portable hyperbaric capability, supplemental oxygen cylinders, and trained wilderness first-responders.",
    badge: "Safety Priority",
  },
  {
    id: "feature-small-groups",
    iconName: "Users",
    title: "Small Curated Batches",
    subtitle: "Max 12 trekkers per group",
    description:
      "We strictly limit batch sizes to guarantee high guide-to-trekker ratios, personalized safety attention, and minimal trail footprint.",
  },
  {
    id: "feature-eco-pledge",
    iconName: "Leaf",
    title: "Leave No Trace Commitment",
    subtitle: "Zero-plastic sanctuary trekking",
    description:
      "We pack out all non-biodegradable waste, support local high-altitude village economies, and conduct regular cleanup treks in Gangotri.",
    badge: "Eco Champion",
  },
  {
    id: "feature-premium-gear",
    iconName: "Award",
    title: "All-Weather Expedition Gear",
    subtitle: "Four-season tents & -10°C sleeping bags",
    description:
      "Top-tier windproof geodesic tents, sanitized sub-zero sleeping bags, microspikes, and insulated mattresses provided standard.",
  },
  {
    id: "feature-high-success",
    iconName: "Zap",
    title: "High Summit Success Rate",
    subtitle: "Proper acclimatization itineraries",
    description:
      "Our itineraries include calculated buffer days and gradual height gain profiles ensuring seamless acclimatization for all fitness levels.",
  },
];
