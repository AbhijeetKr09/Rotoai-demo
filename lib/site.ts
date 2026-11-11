/**
 * Central site configuration.
 * CONFIRM BEFORE LAUNCH: contact details differ between supplied materials.
 * Everything that appears on the site reads from here.
 */
export const site = {
  name: "RotoAI Pvt. Ltd.",
  short: "RotoAI",
  url: "https://rotoai.in",
  tagline: "Physics-based AI and engineering simulation for industrial machines",
  contact: {
    // From the 2026 RotoAI brochure.
    email: "admin@rotoai.in",
    phone: "+91 88103 16130",
    phoneHref: "tel:+918810316130",
    address: "2-B-5D, R&I Park, IIT Delhi, New Delhi 110016",
    mapUrl: "https://maps.app.goo.gl/spRhi7925bzZL8zm9",
  },
  // Final product name confirmed as RotoAI Vision. The legacy site called
  // predictive maintenance "RotoAlert". Change here only.
  softwareName: "RotoAI Vision",
} as const;

export type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
};

export const nav: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "All services", href: "/services" },
      { label: "Predictive Maintenance", href: "/services/predictive-maintenance" },
      { label: "Design & Simulation", href: "/services/engineering-design-simulation" },
      { label: "Rotordynamic & Vibration", href: "/services/rotordynamic-vibration-analysis" },
    ],
  },
  {
    label: "Products",
    href: "/products",
    children: [
      { label: "All products", href: "/products" },
      { label: "RotoAI DAQ", href: "/products/daq" },
      { label: "RotoAI Vision software", href: "/products/vision" },
      { label: "IoT / Non-IoT deployment", href: "/products/deployment" },
      { label: "Local system setup", href: "/products/setup" },
      { label: "Digital Twin", href: "/products/digital-twin" },
    ],
  },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Client Portfolio", href: "/portfolio" },
  { label: "About Us", href: "/about" },
  { label: "Feedback", href: "/feedback" },
];
