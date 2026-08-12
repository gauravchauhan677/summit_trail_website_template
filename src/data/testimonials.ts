export interface Testimonial {
  id: string;
  name: string;
  role: string;
  location: string;
  trekTaken: string;
  rating: number;
  date: string;
  content: string;
  avatarInitials: string;
}

export const testimonialsData: Testimonial[] = [
  {
    id: "review-1",
    name: "Vikram Malhotra",
    role: "Senior Trekker",
    location: "Bengaluru, India",
    trekTaken: "Kedartal Trek",
    rating: 5,
    date: "October 2025",
    content:
      "Trekking to Kedartal with the native Uttarkashi team was an unforgettable experience. Their safety protocols, oxygen readiness, and deep knowledge of the Gangotri sanctuary made a challenging high-altitude trail feel completely secure.",
    avatarInitials: "VM",
  },
  {
    id: "review-2",
    name: "Elena Rostova",
    role: "Alpine Photographer",
    location: "Zurich, Switzerland",
    trekTaken: "Gaumukh Tapovan",
    rating: 5,
    date: "May 2025",
    content:
      "The camp at Tapovan directly facing Mount Shivling at sunrise was pure magic. The food was hot and nutritious even at 4,400 meters, and the guide’s local mountain stories kept us inspired every step.",
    avatarInitials: "ER",
  },
  {
    id: "review-3",
    name: "Ananya & Rohan Sharma",
    role: "Adventure Couple",
    location: "New Delhi, India",
    trekTaken: "Dayara Bugyal",
    rating: 5,
    date: "December 2025",
    content:
      "Our winter snow trek to Dayara Bugyal was seamless. From Raithal home-stay warmth to quality microspikes and warm sleeping bags, everything was top tier. Highly recommended for couples and families!",
    avatarInitials: "AR",
  },
  {
    id: "review-4",
    name: "Dr. Marcus Vance",
    role: "Mountaineer",
    location: "London, UK",
    trekTaken: "Auden’s Col Expedition",
    rating: 5,
    date: "September 2025",
    content:
      "Auden’s Col requires elite technical leadership. The lead guides from Uttarkashi fixed ropes across crevasses flawlessly. Outstanding mountain craft and environmental ethics.",
    avatarInitials: "MV",
  },
];
