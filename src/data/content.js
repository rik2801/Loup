export const navLinks = [
  { label: "What we do", href: "#what-we-do" },
  { label: "Why we do it", href: "#why-we-do" },
  { label: "Stories", href: "#stories" },
  { label: "Contact", href: "#contact" },
];

export const whatWeDo = [
  {
    id: "design",
    number: "01",
    title: "Design",
    roles: [
      "Product Design",
      "Brand/Graphic Designers",
      "User Researchers",
      "Head of Design",
    ],
  },
  {
    id: "product",
    number: "02",
    title: "Product",
    roles: [
      "Product Managers",
      "Product Analysts",
      "Product Marketers",
      "Head of Product",
    ],
  },
  {
    id: "tech",
    number: "03",
    title: "Tech",
    roles: [
      "Software Engineers",
      "Mobile App Developer",
      "Project Managers",
      "Head of Technology",
    ],
  },
];

const portrait = (id) =>
  `https://images.unsplash.com/${id}?w=480&h=480&fit=crop&crop=faces&auto=format&q=80`;

export const people = [
  {
    name: "Maya Chen",
    category: "Product Design",
    image: portrait("photo-1573496359142-b8d87734a5a2"),
  },
  {
    name: "James Okoro",
    category: "Engineering",
    image: portrait("photo-1507003211169-0a1dd7228f2d"),
  },
  {
    name: "Sofia Reyes",
    category: "Brand Design",
    image: portrait("photo-1580489944761-15a19d654956"),
  },
  {
    name: "Daniel Park",
    category: "Product",
    image: portrait("photo-1472099645785-5658abf4ff4e"),
  },
  {
    name: "Aisha Patel",
    category: "UX Research",
    image: portrait("photo-1534528741775-53994a69daeb"),
  },
  {
    name: "Marcus Webb",
    category: "Mobile",
    image: portrait("photo-1519345182560-3f2917c472ef"),
  },
  {
    name: "Elena Vasquez",
    category: "Product Marketing",
    image: portrait("photo-1544005313-94ddf0286df2"),
  },
  {
    name: "Chris Taylor",
    category: "Engineering Lead",
    image: portrait("photo-1560250097-0b93528c311a"),
  },
  {
    name: "Nina Brooks",
    category: "Head of Design",
    image: portrait("photo-1573497019940-1c28c88b4f3e"),
  },
  {
    name: "Ryan Kim",
    category: "Product Manager",
    image: portrait("photo-1500648767791-00dcc994a43e"),
  },
  {
    name: "Jordan Lee",
    category: "Software",
    image: portrait("photo-1506794778202-cad84cf45f1d"),
  },
  {
    name: "Priya Sharma",
    category: "Design Ops",
    image: portrait("photo-1438761681033-6461ffad8d80"),
  },
  {
    name: "Alex Morgan",
    category: "Product Analyst",
    image: portrait("photo-1556157382-97eda2d62296"),
  },
  {
    name: "Taylor Wright",
    category: "Technology",
    image: portrait("photo-1594744803329-e58b31de8bf5"),
  },
];

export const peopleGridSlots = [
  0, 1, 2, 3, 4,
  5, 6, "you", 7, 8,
  9, 10, 11, 12, 13,
];

export const testimonials = [
  {
    id: 1,
    quote:
      "Jonny's team were always a complete stand-out. Their thoughtful approach and complete understanding of our high-caliber requirements always exceeded our expectations. Each team member takes time to thoroughly understand the business, the client, and the talent requirements, then delivers amazing results. What truly sets them apart is their attention to detail.",
    name: "Ben",
    role: "Global Talent Manager",
    company: "Johnson & Johnson",
    type: "Hiring Manager",
  },
  {
    id: 2,
    quote:
      "Team Loup truly understands what it takes to find the right talent. Jonny has been an incredible staffing partner and a close friend for years, and I've consistently been impressed with how his teams go above and beyond. No matter how complex or niche the role, they always seem to know exactly what we need, and they consistently deliver exceptional candidates.",
    name: "Ash",
    role: "Global Talent Director",
    company: "Warner Bros. Discovery",
    type: "Talent Director",
  },
  {
    id: 3,
    quote:
      "I've had the pleasure of working with Jonny and his teams for many years, and every experience has been a testament to his professionalism and skill. He has a rare ability to cultivate deep, meaningful relationships with everyone he encounters. Whether it's clients, candidates, or colleagues, he connects on a personal level that builds trust and long-lasting partnerships.",
    name: "Heather",
    role: "Talent Acquisition Manager",
    company: "Spotify",
    type: "Talent Acquisition",
  },
];

const igImage = (id) =>
  `https://images.unsplash.com/${id}?w=640&h=640&fit=crop&auto=format&q=80`;

export const instagramHandle = "@team.loup";
export const instagramUrl = "https://www.instagram.com/team.loup/";

export const instagramPosts = [
  {
    id: 1,
    image: igImage("photo-1522071820081-009f0129c71c"),
    caption:
      "Monday in Williamsburg — coffee, callbacks, and conversations with designers we admire.",
    likes: 312,
    comments: 18,
    date: "Mar 4, 2025",
  },
  {
    id: 2,
    image: igImage("photo-1497366216548-37526070297c"),
    caption:
      "New studio energy. Grateful for this team and the talent we get to represent every day.",
    likes: 428,
    comments: 24,
    date: "Feb 21, 2025",
  },
  {
    id: 3,
    image: igImage("photo-1556761175-5973dc0f32e7"),
    caption:
      "Behind the scenes: prepping shortlists for product leaders hiring across NYC and SF.",
    likes: 267,
    comments: 11,
    date: "Feb 8, 2025",
  },
  {
    id: 4,
    image: igImage("photo-1517245386807-bb43f82c33c4"),
    caption:
      "Design leaders dinner — thank you to everyone who came and shared what great teams look like.",
    likes: 591,
    comments: 42,
    date: "Jan 29, 2025",
  },
  {
    id: 5,
    image: igImage("photo-1600880292203-757bb62b4baf"),
    caption:
      "Placement day. Nothing beats the call when a candidate lands the role they wanted.",
    likes: 384,
    comments: 31,
    date: "Jan 15, 2025",
  },
  {
    id: 6,
    image: igImage("photo-1552664730-d307ca884978"),
    caption:
      "Team Loup at Austin Design Week — always inspired by the craft in this community.",
    likes: 219,
    comments: 9,
    date: "Dec 12, 2024",
  },
  {
    id: 7,
    image: igImage("photo-1557804506-669a67965ba0"),
    caption:
      "What is going on? A very good week of intros, portfolio reviews, and new friendships.",
    likes: 356,
    comments: 27,
    date: "Nov 30, 2024",
  },
  {
    id: 8,
    image: igImage("photo-1542744173-8e7e53415bb0"),
    caption:
      "London ↔ NYC sync. Our team across both cities, one standard: people first.",
    likes: 198,
    comments: 14,
    date: "Nov 8, 2024",
  },
];

export const formLinks = {
  talent: "https://www.teamloup.com/help-me-hire",
  work: "https://www.teamloup.com/help-me-find-a-job",
};

export const footerLinks = [
  { label: "Contact", href: "https://www.teamloup.com/contact" },
  { label: "Loup In", href: "https://www.teamloup.com/loup-in" },
];

export const locations = [
  "New York",
  "Austin",
  "San Francisco",
  "London",
];

export const socialLinks = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/team.loup/",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/teamloup/",
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@teamloup",
  },
];
