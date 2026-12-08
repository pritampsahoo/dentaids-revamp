export const SITE_CONFIG = {
  companyName: "Global Dent Aids Pvt. Ltd.",
  shortName: "Global Dent Aids",
  parentHeritage: "STIM Brushes (Est. 1965)",
  location: "91, NSEZ, Phase II, Noida, Gautam Buddha Nagar, India - 201305",
  shortLocation: "Noida Special Economic Zone (NSEZ), India",
  phone: "+91 120 487 0000",
  phoneRaw: "+911204870000",
  email: "inquiry@globaldentaids.com",
  dailyCapacity: "1,500,000",
  tagline: "Among the world's premium manufacturers of interdental brushes",
  offering:
    "360-degree OEM & private-label solutions for interdental brushes and oral-care products",
  disclaimer:
    "Concept redesign by Pritam Priyambad Sahoo for Garage Collective assessment. Not the official website.",
};

export const NAV_LINKS = [
  { label: "About", href: "/about" },
  { label: "Manufacturing", href: "/manufacturing" },
  { label: "Products & OEM", href: "/products" },
  { label: "Sustainability", href: "/sustainability" },
  { label: "Careers", href: "/careers" },
];

export const KEY_METRICS = [
  {
    value: "1.5M",
    label: "Brushes Manufactured Daily",
    note: "Automated high-volume output",
  },
  {
    value: "3 Plants",
    label: "Noida SEZ Facilities",
    note: "Export-focused Phase II units",
  },
  {
    value: "6× Winner",
    label: "Best Performing Factory",
    note: "Ministry of Commerce & Industry (2015–2020)",
  },
  {
    value: "30% Solar",
    label: "Renewable Facility Power",
    note: "FSC™ certified products on request",
  },
];

export const VISION_PILLARS = [
  "Continuously meet market requirements and maintain an ethical and empathetic relationship with customers and suppliers.",
  "Train, motivate and empower every individual to live and work as a team, in a spirit of kinship, ownership and cooperation, to continuously enhance the quality of life of all stakeholders.",
  "Undertake R&D activities to improve the prevalent manufacturing process and develop commercially viable new products.",
  "Benchmark the performance of manufacturing facilities, systems and processes to achieve the highest international standards.",
  "Consistently source and produce specialty products and services at the least possible cost.",
];

export interface LeaderMember {
  name: string;
  role: string;
  group: "Board & Directors" | "Executive & Operations";
  image: string;
}

export const LEADERSHIP_TEAM: LeaderMember[] = [
  {
    name: "Vineet Khuller",
    role: "Managing Director",
    group: "Board & Directors",
    image: "/images/leaders/vineet-khuller.jpg",
  },
  {
    name: "Renu Khuller",
    role: "Director",
    group: "Board & Directors",
    image: "/images/leaders/renu-khuller.jpg",
  },
  {
    name: "Ramesh Wadhwa",
    role: "Independent Director",
    group: "Board & Directors",
    image: "/images/leaders/ramesh-wadhwa.jpg",
  },
  {
    name: "Sharan Maira",
    role: "Director",
    group: "Board & Directors",
    image: "/images/leaders/sharan-maira.jpg",
  },
  {
    name: "Viren Khuller",
    role: "Director",
    group: "Board & Directors",
    image: "/images/leaders/viren-khuller.jpg",
  },
  {
    name: "Mike Levenstein",
    role: "Executive Director",
    group: "Board & Directors",
    image: "/images/leaders/mike-levenstein.jpg",
  },
  {
    name: "Sanjeev Murgai",
    role: "Chief Executive Officer",
    group: "Executive & Operations",
    image: "/images/leaders/sanjeev-murgai.jpg",
  },
  {
    name: "Kuljeet Singh",
    role: "Chief Financial Officer",
    group: "Executive & Operations",
    image: "/images/leaders/kuljeet-singh.jpg",
  },
  {
    name: "Amit Ghosh",
    role: "Vice President – Sales & Marketing",
    group: "Executive & Operations",
    image: "/images/leaders/amit-ghosh.jpg",
  },
  {
    name: "Pradeep Debnath",
    role: "General Manager",
    group: "Executive & Operations",
    image: "/images/leaders/pradeep-debnath.jpg",
  },
  {
    name: "Navin Singh",
    role: "Assistant General Manager, Production",
    group: "Executive & Operations",
    image: "/images/leaders/navin-singh.jpg",
  },
  {
    name: "Arun Kohli",
    role: "Inventory and Purchase Controller",
    group: "Executive & Operations",
    image: "/images/leaders/arun-kohli.jpg",
  },
];

export const PLANTS = [
  {
    name: "Plant 1 (Main Branch)",
    address: "91 NSEZ, Noida Phase II, Uttar Pradesh 201305, India",
    focus: "Headquarters & primary interdental brush manufacturing unit",
  },
  {
    name: "Plant 2",
    address: "6 NSEZ, Noida Phase II, Uttar Pradesh 201305, India",
    focus: "Dedicated export-zone production facility",
  },
  {
    name: "Plant 3",
    address: "173–175 NSEZ, Noida Phase II, Uttar Pradesh 201305, India",
    focus: "Expanded multi-plot manufacturing infrastructure",
  },
];

export const AWARD_YEARS = ["2015", "2016", "2017", "2018", "2019", "2020"];

export const CSR_PARTNERS = [
  {
    name: "Bharat Vikas Parishad",
    description:
      "Serving the Divyang by manufacturing and providing artificial limbs.",
  },
  {
    name: "Modicare Foundation",
    description:
      "Empowering children, adolescents, women, and underprivileged communities through education, health, nutrition, life skills, and leadership.",
  },
  {
    name: "Manav Kalyan Foundation",
    description:
      "Promoting sustainable community development initiatives.",
  },
  {
    name: "Istri Arya Samaj Nizamuddin",
    description:
      "Providing education to women and underprivileged groups along with free dental and eye treatment.",
  },
];

export const SUSTAINABILITY_STATS = [
  {
    metric: "30%",
    title: "Solar-Powered Operations",
    detail:
      "30% of facility energy comes from solar power, paired with natural-light architecture, energy-saving LEDs, and low-power machinery.",
  },
  {
    metric: "+20%",
    title: "Rainwater & Wastewater Efficiency",
    detail:
      "All manufacturing facilities feature rainwater harvesting borewells, increasing wastewater management efficiency by 20%.",
  },
  {
    metric: "99%",
    title: "Eco-Friendly Interdental Brush",
    detail:
      "Industry pioneer with a 99% eco-friendly birch wood handle brush, renewable filament materials, and 100% recycled packaging.",
  },
  {
    metric: "FSC™",
    title: "Responsibly Sourced Materials",
    detail:
      "FSC™ certified with wood and raw materials sourced from FSC-certified suppliers. FSC™-certified products available upon request.",
  },
];
