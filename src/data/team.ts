export interface TeamMember {
  id: string;
  name: string;
  role: string;
  experienceYears: number;
  certifications: string[];
  bio: string;
  hometown: string;
  initials: string;
}

export const teamData: TeamMember[] = [
  {
    id: "member-1",
    name: "Mahipal Singh Rawat",
    role: "Founder & Lead Expedition Master",
    experienceYears: 16,
    certifications: ["NIM Advance Mountaineering", "Search & Rescue Specialist", "Wilderness First Responder"],
    bio: "Born in Gangotri valley, Mahipal has led over 120 high-altitude expeditions including Auden's Col and Kalindi Khal.",
    hometown: "Uttarkashi, Uttarakhand",
    initials: "MR",
  },
  {
    id: "member-2",
    name: "Virendra Singh Panwar",
    role: "Senior Trekking Guide",
    experienceYears: 12,
    certifications: ["NIM Basic & Advance Mountaineering", "First Aid Certified"],
    bio: "Specialist in Kedartal and Gaumukh Tapovan routes. Known for his keen eye for mountain flora and weather patterns.",
    hometown: "Harsil, Uttarkashi",
    initials: "VP",
  },
  {
    id: "member-3",
    name: "Dr. Sunita Chauhan",
    role: "High-Altitude Medical Officer",
    experienceYears: 9,
    certifications: ["MBBS", "Diploma in Mountain Medicine", "Wilderness Emergency Care"],
    bio: "Oversees oxygen readiness, health screenings, and acclimatization protocols for all SummitTrail treks.",
    hometown: "Dehradun, Uttarakhand",
    initials: "SC",
  },
  {
    id: "member-4",
    name: "Devendra Semwal",
    role: "Head Expedition Chef",
    experienceYears: 14,
    certifications: ["High Altitude Culinary Specialist", "Hygiene & Sanitation Certified"],
    bio: "Prepares hot, nutritious, high-energy meals even at sub-zero camp altitudes of 4,800m.",
    hometown: "Raithal, Uttarkashi",
    initials: "DS",
  },
];
