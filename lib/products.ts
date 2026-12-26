export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFeature {
  title: string;
  description: string;
}

export interface ProductFAQ {
  question: string;
  answer: string;
}

export interface Product {
  slug: string;
  name: string;
  tagline: string;
  headline: string;
  overview: string;
  useCase: string;
  disciplines: string[];
  status: "available" | "coming-soon";
  distance?: string;
  specs: ProductSpec[];
  features: ProductFeature[];
  compatibility: ProductSpec[];
  installation: string[];
  faq: ProductFAQ[];
  relatedSlugs: string[];
}

export const products: Product[] = [
  {
    slug: "match-10",
    name: "Match 10",
    tagline: "10m Electronic Target System",
    headline: "Instant shot detection for precision pistol and rifle at 10 metres",
    overview:
      "Competition-grade accuracy with real-time scoring and advanced performance analytics. Designed for training and club match environments where every millimetre counts.",
    useCase: "10m air pistol and air rifle disciplines",
    disciplines: ["Air Pistol", "Air Rifle", "10m"],
    status: "available",
    distance: "10m",
    specs: [
      { label: "Distance", value: "10m" },
      { label: "Discipline", value: "Air pistol and air rifle" },
      { label: "Detection", value: "Instant shot registration" },
      { label: "Accuracy", value: "Competition-grade precision" },
      { label: "ISSF Status", value: "Not currently ISSF approved" },
      { label: "Communication", value: "Bluetooth + Ethernet" },
    ],
    features: [
      { title: "Instant Detection", description: "Every shot registered instantly and shown on screen straight away." },
      { title: "Live Analytics", description: "Mean radius, grouping and trend analysis displayed in real time." },
      { title: "Cloud Sync", description: "Session data synchronised across range infrastructure and mobile devices." },
      { title: "Coach View", description: "Dedicated interface for coaches to monitor athlete performance live." },
    ],
    compatibility: [
      { label: "Software", value: "TechAim Range Control v2.1+" },
      { label: "Hub", value: "TechAim Control Hub Gen 2" },
      { label: "Tablets", value: "iOS 15+, Android 11+" },
    ],
    installation: [
      "Standard 10m lane mounting bracket included",
      "Minimum lane width: 0.75m",
      "Power: 12V DC via control hub",
      "Network: Ethernet or Bluetooth to hub",
    ],
    faq: [
      { question: "Is Match 10 ISSF approved?", answer: "No. Match 10 is not ISSF approved. It is designed for training and club use." },
      { question: "Can I integrate with existing range software?", answer: "A developer API for third-party integration is in development. Contact us to discuss your integration needs." },
    ],
    relatedSlugs: ["match-50", "elite"],
  },
  {
    slug: "match-50",
    name: "Match 50",
    tagline: "50m Electronic Target System",
    headline: "Precision measurement for small-bore rifle at 50 metres",
    overview:
      "Built for the demands of 50m rifle competition. Reliable operation in outdoor ranges with advanced analytics for training and match scoring.",
    useCase: "50m rifle and small-bore disciplines",
    disciplines: ["50m Rifle", "Small-bore", "Prone"],
    status: "available",
    distance: "50m",
    specs: [
      { label: "Distance", value: "50m" },
      { label: "Discipline", value: "Small-bore rifle" },
      { label: "Detection", value: "Instant shot registration" },
      { label: "Accuracy", value: "Competition-grade precision" },
      { label: "ISSF Status", value: "Not currently ISSF approved" },
      { label: "Communication", value: "Ethernet + control hub" },
    ],
    features: [
      { title: "Outdoor Reliability", description: "Engineered for consistent performance in variable range conditions." },
      { title: "Extreme Spread Analysis", description: "Automatic calculation of grouping metrics after every series." },
      { title: "Competition Mode", description: "Full match management with real-time scoring and spectator display." },
      { title: "Session History", description: "Complete training history with comparative performance trends." },
    ],
    compatibility: [
      { label: "Software", value: "TechAim Range Control v2.1+" },
      { label: "Hub", value: "TechAim Control Hub Gen 2" },
      { label: "Display", value: "Spectator display module optional" },
    ],
    installation: [
      "Heavy-duty outdoor mounting frame included",
      "Backstop clearance as required by your range safety rules",
      "Power: 12V DC via control hub",
      "Network: Ethernet recommended for outdoor ranges",
    ],
    faq: [
      { question: "Does Match 50 work in outdoor conditions?", answer: "Yes. Match 50 is designed for outdoor range environments with weather-resistant housing." },
      { question: "What analytics are available?", answer: "Heat maps, mean radius, extreme spread, trend analysis and session comparison are all included." },
    ],
    relatedSlugs: ["match-10", "lr"],
  },
  {
    slug: "lr",
    name: "LR",
    tagline: "Long Range Target System",
    headline: "Precision measurement extended to long-range disciplines",
    overview:
      "Next-generation long-range electronic scoring with advanced analytics for training at extended distances.",
    useCase: "Long-range rifle training and competition",
    disciplines: ["Long Range", "300m+", "F-Class"],
    status: "coming-soon",
    distance: "300m+",
    specs: [
      { label: "Distance", value: "300m and beyond" },
      { label: "Discipline", value: "Long-range rifle" },
      { label: "Detection", value: "Advanced sensor array" },
      { label: "Analytics", value: "Full platform integration" },
    ],
    features: [
      { title: "Extended Range", description: "Electronic scoring planned for distances beyond 50m." },
      { title: "Wind Correlation", description: "Optional environmental data integration for training insights." },
    ],
    compatibility: [{ label: "Software", value: "TechAim Range Control v3.0 (planned)" }],
    installation: ["Specifications available upon release"],
    faq: [{ question: "When will LR be available?", answer: "Register your interest via our contact page to receive launch updates." }],
    relatedSlugs: ["match-50", "elite"],
  },
  {
    slug: "hunter",
    name: "Hunter",
    tagline: "Hunting Target System",
    headline: "A large electronic target for hunting-style practice with animal targets",
    overview:
      "Hunter is a new, bigger Tech Aim target designed for hunting-style practice. A full-size animal target sits in a large opening, and every shot is shown and scored on screen, so you can see straight away whether you hit the vital area. The design is our own and is still a concept: it has not been built or tested yet.",
    useCase: "Hunting-style practice and club hunting exercises",
    disciplines: ["Hunting practice", "Animal targets", "Outdoor"],
    status: "coming-soon",
    specs: [
      { label: "Status", value: "Concept design, in development, not yet tested" },
      { label: "Target opening", value: "About 1050 x 1050 mm (concept)" },
      { label: "Outside size", value: "About 1.2 x 1.2 m, about 1.6 m tall (concept)" },
      { label: "Stand", value: "Free-standing frame, weighed down with sandbags" },
      { label: "Targets", value: "Animal targets with scoring zones" },
    ],
    features: [
      { title: "Animal Targets", description: "Full-size animal targets with scoring zones, shown on screen with every shot." },
      { title: "Shows Every Shot", description: "Each hit is marked on the animal, so you see exactly where the shot went." },
      { title: "Built for Outdoors", description: "A heavy, free-standing frame meant for outdoor ranges." },
      { title: "Tech Aim Software", description: "Scored in the Tech Aim software on a Windows computer. Animal scoring is in development." },
    ],
    compatibility: [{ label: "Software", value: "Tech Aim scoring software (Windows), animal scoring in development" }],
    installation: [
      "Free-standing frame, no building work needed (concept)",
      "Range safety, backstop and allowed calibres to be confirmed after testing",
    ],
    faq: [
      { question: "When will Hunter be available?", answer: "Hunter is still a concept design and has not been tested yet. Register your interest and we will let you know when it is ready." },
      { question: "Which calibres can I use?", answer: "We will only confirm calibres after the target has been built and tested. Until then we make no calibre or safety claims." },
    ],
    relatedSlugs: ["match-50", "match-10"],
  },
  {
    slug: "elite",
    name: "Elite",
    tagline: "Elite Competition System",
    headline: "Planned competition system for larger club and provincial events",
    overview: "A planned competition platform combining our scoring hardware with event management and live displays. Currently in development.",
    useCase: "Larger competition events",
    disciplines: ["Competition", "Multi-lane events"],
    status: "coming-soon",
    specs: [
      { label: "Tier", value: "Elite competition" },
      { label: "Event Management", value: "Full competition suite" },
      { label: "Spectator", value: "Live display integration" },
    ],
    features: [
      { title: "Event Management", description: "Complete competition workflow from qualification to finals." },
      { title: "Multi-lane Control", description: "Centralised management of entire range infrastructure." },
    ],
    compatibility: [{ label: "Software", value: "TechAim Competition Suite" }],
    installation: ["Custom range consultation required"],
    faq: [{ question: "Can Elite manage multi-day events?", answer: "Multi-day event management is planned. Register your interest for updates." }],
    relatedSlugs: ["match-10", "match-50"],
  },
  {
    slug: "x",
    name: "X",
    tagline: "Next Generation Platform",
    headline: "Our next platform, currently in development",
    overview: "A planned platform bringing our targets, scoring and analytics together. Currently in development.",
    useCase: "Next-generation range infrastructure",
    disciplines: ["Multiple disciplines", "In development"],
    status: "coming-soon",
    specs: [
      { label: "Generation", value: "Next generation" },
      { label: "Platform", value: "Unified analytics + hardware" },
    ],
    features: [
      { title: "Unified Platform", description: "Single platform spanning all disciplines and range types." },
      { title: "Training Insights", description: "Planned training feedback based on your shooting history." },
    ],
    compatibility: [{ label: "Software", value: "TechAim Platform X" }],
    installation: ["Details forthcoming"],
    faq: [{ question: "How do I stay informed about X?", answer: "Contact our engineering team or subscribe via the contact page." }],
    relatedSlugs: ["elite", "lr"],
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getAvailableProducts(): Product[] {
  return products.filter((p) => p.status === "available");
}

export function getRelatedProducts(slug: string): Product[] {
  const product = getProduct(slug);
  if (!product) return [];
  return product.relatedSlugs.map((s) => getProduct(s)).filter(Boolean) as Product[];
}
