/** Structured content. Edit here, not in the page files. */

export const industries = [
  "Aerospace and Defence",
  "Oil and Gas",
  "Power Generation",
  "Manufacturing",
  "Marine and Offshore",
  "Heavy Machinery",
];

export const workflow = [
  { step: "Sense", copy: "Sensors on the machine measure how it is running." },
  { step: "Acquire", copy: "The RotoAI DAQ samples and timestamps every channel." },
  { step: "Analyse", copy: "RotoAI Vision turns the signals into spectra, trends and fault checks." },
  { step: "Act", copy: "Your team gets a health status, alerts and reports to plan around." },
];

export const benefits = [
  { title: "Higher reliability", copy: "See abnormal behaviour early, while there is still time to plan a fix." },
  { title: "Better designs", copy: "Compare design options in simulation before, or alongside, physical tests." },
  { title: "Less downtime", copy: "Schedule maintenance from measured condition instead of a fixed calendar." },
];

export type Service = {
  slug: string;
  title: string;
  short: string;
  intro: string;
  groups: { heading: string; items: string[] }[];
  note?: string;
  enquiryValue: string;
};

export const services: Service[] = [
  {
    slug: "predictive-maintenance",
    title: "Predictive Maintenance & Condition Monitoring",
    short: "Track machine health and catch abnormal behaviour early.",
    intro:
      "We set up monitoring on rotating and other industrial equipment, read the measurements with you, and help your team decide when maintenance is actually due.",
    groups: [
      {
        heading: "What this covers",
        items: [
          "Real-time condition monitoring",
          "Rotating machinery monitoring",
          "Vibration and anomaly detection",
          "Fault diagnosis and failure prediction",
          "Maintenance advice based on measured data",
          "Sensor-based health assessment",
        ],
      },
    ],
    note: "Monitoring gives you a clear view of how a machine is behaving. It cannot promise that every failure will be caught in advance.",
    enquiryValue: "Predictive Maintenance",
  },
  {
    slug: "engineering-design-simulation",
    title: "Engineering Design & Simulation",
    short: "FEA, CFD and CAD to check and improve a design before it is built.",
    intro:
      "We work alongside your design team on simulation. You see how a part behaves under load, heat or flow, compare options, and fix weak points before or during physical testing.",
    groups: [
      {
        heading: "Finite Element Analysis (FEA/FEM)",
        items: ["Structural analysis", "Thermal analysis", "Deformation and stress analysis", "Fatigue analysis", "Design validation"],
      },
      {
        heading: "Computational Fluid Dynamics (CFD)",
        items: ["Fluid-flow simulations", "Airflow analysis", "Pressure distribution", "Thermal-fluid analysis", "Simulation-to-experiment correlation"],
      },
      {
        heading: "CAD modelling",
        items: ["Engineering geometry development", "Design modifications", "Component modelling", "Geometry optimisation"],
      },
      {
        heading: "Also available",
        items: ["Rotordynamic analysis", "Vibration analysis", "Benchmarking", "Design validation and optimisation"],
      },
    ],
    enquiryValue: "Engineering Simulation",
  },
  {
    slug: "rotordynamic-vibration-analysis",
    title: "Rotordynamic & Vibration Analysis",
    short: "Rotor-bearing models, critical speeds and vibration diagnosis.",
    intro:
      "We model rotor-bearing systems and study how they vibrate, so critical speeds, stability margins and fault signatures are known before they cause a breakdown.",
    groups: [
      {
        heading: "What this covers",
        items: [
          "Rotor-bearing system modelling",
          "Critical speed analysis",
          "Vibration behaviour",
          "Unbalance and misalignment analysis",
          "Bearing and seal influence",
          "Transient response",
          "Rotating machinery stability",
          "Vibration diagnostics",
        ],
      },
    ],
    enquiryValue: "Vibration Analysis",
  },
];

export type Product = {
  slug: string;
  title: string;
  short: string;
  href: string;
};

export const products: Product[] = [
  {
    slug: "daq",
    title: "Data Acquisition Hardware (DAQ)",
    short: "Captures sensor signals on the machine and passes them to RotoAI Vision.",
    href: "/products/daq",
  },
  {
    slug: "vision",
    title: "RotoAI Vision Monitoring Software",
    short: "Turns raw sensor readings into health status, trends and alerts.",
    href: "/products/vision",
  },
  {
    slug: "digital-twin",
    title: "Digital Twin Technology",
    short: "A physics model of your machine, checked against how it actually runs.",
    href: "/products/digital-twin",
  },
  {
    slug: "deployment",
    title: "Deployment and Installation",
    short: "Run everything on a local PC inside the plant, or connect to the cloud for remote access.",
    href: "/products/deployment",
  },
];

/** First-generation DAQ: only facts from the supplied marketing presentation. */
export const daqGen1Specs: [string, string][] = [
  ["Input channels", "8, simultaneous"],
  ["Acquisition rate", "Up to 10 kS/s"],
  ["Display", "OLED"],
  ["Data transmission", "Wired and wireless"],
  ["Connectivity", "USB and Wi-Fi"],
  ["Time reference", "Timestamped data acquisition"],
  ["Software", "Integrates with RotoAI Vision"],
];

export const TBA = "To be announced";
export const daqComparison: { feature: string; gen1: string; next: string }[] = [
  { feature: "Status", gen1: "Available. Contact us for lead times", next: "Under development" },
  { feature: "Input channels", gen1: "8, simultaneous", next: TBA },
  { feature: "Acquisition rate", gen1: "Up to 10 kS/s", next: TBA },
  { feature: "Display", gen1: "OLED", next: TBA },
  { feature: "Connectivity", gen1: "USB, Wi-Fi", next: TBA },
  { feature: "Wired / wireless transmission", gen1: "Both", next: TBA },
  { feature: "Sensor compatibility", gen1: "Being confirmed", next: TBA },
  { feature: "Software", gen1: "RotoAI Vision", next: TBA },
];

export const visionCapabilities = [
  "Live sensor monitoring",
  "FFT and spectrum analytics",
  "Envelope analysis",
  "Vibration monitoring",
  "Bearing fault analysis",
  "BPFO and BPFI analysis",
  "RMS analysis",
  "Motor-current and phase-imbalance analysis",
  "Live trends",
  "Machine-health status",
  "Fault alerts",
  "Probable failing component",
  "Engineering reports",
];

export const uploadFormats = ["CSV", "Excel", "B&K", "SPM"];
export const uploadSteps = [
  { title: "Upload", copy: "Drag in a CSV, Excel, B&K or SPM file, or browse for one." },
  { title: "Inspect", copy: "The software reads the file and finds the sensor channels, CH1 to CH8." },
  { title: "Review", copy: "A short summary shows what was found." },
  { title: "Synchronise", copy: "Sessions are aligned so all channels share one time base." },
  { title: "Analyse", copy: "Run the analysis with one click." },
];

export type Deployment = {
  id: "local" | "iot";
  label: string;
  headline: string;
  chain: string[];
  points: string[];
  enquiryValue: string;
};

export const deployments: Deployment[] = [
  {
    id: "local",
    label: "Non-IoT / On-Premise",
    headline: "Monitoring that stays inside the plant",
    chain: ["Industrial machine", "Sensors", "RotoAI DAQ", "Local PC", "RotoAI Vision"],
    points: [
      "Local data acquisition",
      "On-premise processing",
      "Live view and FFT analytics",
      "Fault alerts on the local screen",
      "Data remains within the plant",
      "Works without an internet connection",
    ],
    enquiryValue: "Non-IoT Deployment",
  },
  {
    id: "iot",
    label: "IoT / Connected",
    headline: "Connected monitoring with remote access",
    chain: ["Industrial machine", "Sensors", "RotoAI DAQ", "Connectivity layer", "Cloud layer", "Monitoring dashboard"],
    points: [
      "Data sent at an interval you set",
      "Cloud connectivity",
      "Live alerts",
      "Fault alerts",
      "Web dashboard access",
      "Local PC display",
      "Company-server integration",
    ],
    enquiryValue: "IoT Deployment",
  },
];

export const twinSteps = [
  { title: "Create a virtual model", copy: "Build a physics-based model of the machine." },
  { title: "Collect measurements", copy: "Record sensor data from the real machine." },
  { title: "Compare", copy: "Put what the model predicts next to what the machine actually did." },
  { title: "Quantify deviation", copy: "Physics-informed neural networks (PINNs) measure how far the two have drifted apart." },
  { title: "Update the state", copy: "Bring the model back in line with the machine." },
  { title: "Use the result", copy: "Use the updated model for monitoring, diagnosis and tuning." },
];

export type CaseStudy = {
  slug: string;
  title: string;
  focus: string;
  method: string;
  areas: string[];
  overview: string;
  challenge: string;
  objective: string;
  methodology: string[];
  outcome: string;
};

/**
 * Written from the brief. Awaiting the portfolio document for images,
 * software details and documented findings. Nothing quantitative is stated.
 */
export const caseStudies: CaseStudy[] = [
  {
    slug: "needle-tissue-interaction",
    title: "Needle-Tissue Interaction Simulation",
    focus: "FEA-based simulation of needle penetration into soft tissue.",
    method: "FEA",
    areas: ["Structural deformation", "Bending response", "Material interaction modelling"],
    overview: "A finite-element study of how a needle penetrates soft tissue.",
    challenge: "Needle insertion involves large deformation and contact between materials of very different stiffness.",
    objective: "Understand the deformation and bending response of the needle and the material interaction during penetration.",
    methodology: ["Finite-element model of needle and tissue", "Material interaction modelling", "Evaluation of structural deformation and bending"],
    outcome: "Results from this project will be published here once approved for release.",
  },
  {
    slug: "rotating-components-optimisation",
    title: "Performance Optimisation of Rotating Components",
    focus: "FEA-based evaluation of geometric variations in a cupwheel and cutting blade.",
    method: "FEA",
    areas: ["Geometry optimisation", "Stress distribution", "Power consumption", "Fatigue analysis", "Experimental validation"],
    overview: "Geometry variations of a cupwheel and a cutting blade were evaluated with FEA.",
    challenge: "Geometry affects stress, fatigue life and the power a rotating cutting component draws.",
    objective: "Compare geometric variations and identify which perform better, validated against experiments.",
    methodology: ["FEA of geometric variants", "Stress distribution and fatigue evaluation", "Power-consumption assessment", "Experimental validation"],
    outcome: "Results from this project will be published here once approved for release.",
  },
  {
    slug: "hvac-airflow-simulation",
    title: "HVAC System Simulation",
    focus: "CFD simulation of airflow and pressure distribution in a split AC indoor unit.",
    method: "CFD",
    areas: ["Airflow dynamics", "Pressure distribution", "Simulation-to-experiment correlation", "Thermal efficiency"],
    overview: "A CFD study of airflow and pressure in the indoor unit of a split air conditioner.",
    challenge: "Airflow paths and pressure losses inside the unit influence its thermal performance.",
    objective: "Characterise airflow and pressure distribution and correlate the simulation with experiment.",
    methodology: ["CFD model of the indoor unit", "Airflow and pressure-distribution analysis", "Correlation with experiment"],
    outcome: "Results from this project will be published here once approved for release.",
  },
  {
    slug: "pump-vibration-analysis",
    title: "Pump Vibration Analysis",
    focus: "Vibration analysis of rotating pump systems under operational conditions.",
    method: "Rotordynamics",
    areas: ["Critical speed", "Vibration characteristics", "System stability", "Mechanical failure risk"],
    overview: "Vibration analysis of rotating pump systems under operating conditions.",
    challenge: "Critical speeds and stability limits determine whether a pump can run safely across its operating range.",
    objective: "Determine critical speeds, vibration characteristics and stability, and what they imply for failure risk.",
    methodology: ["Rotor-bearing model of the pump", "Critical-speed and vibration-response analysis", "Stability assessment"],
    outcome: "Results from this project will be published here once approved for release.",
  },
];

export type Logo = { name: string; logo?: string; w?: number; h?: number };

/** Logo use approved by RotoAI (brochure, 2026). Keep categories separate. */
export const portfolio: {
  clients: { name: string; logo?: string; industry: string; project: string; caseStudy?: string }[];
  institutional: Logo[];
  ecosystem: Logo[];
} = {
  clients: [],
  institutional: [
    { name: "FITT, IIT Delhi", logo: "/logos/fitt.png", w: 120, h: 117 },
    { name: "IIT Delhi", logo: "/logos/iit-delhi.png", w: 262, h: 262 },
    { name: "IIT Ropar", logo: "/logos/iit-ropar.png", w: 115, h: 118 },
  ],
  ecosystem: [
    { name: "MeitY, Government of India", logo: "/logos/meity.png", w: 94, h: 97 },
    { name: "Startup India", logo: "/logos/startup-india.png", w: 225, h: 54 },
    { name: "STPI", logo: "/logos/stpi.png", w: 91, h: 52 },
    { name: "Oil India", logo: "/logos/oil-india.png", w: 72, h: 107 },
  ],
};

export const enquiryTypes = [
  "Engineering Services",
  "Product Optimisation",
  "Predictive Maintenance",
  "Vibration Analysis",
  "Engineering Simulation",
  "Digital Twin",
  "DAQ, first generation",
  "DAQ, next generation",
  "IoT Deployment",
  "Non-IoT Deployment",
  "Software / RotoAI Vision",
  "Laptop Setup and Installation",
  "Other",
];

export const feedbackCategories = [
  "Product Feedback",
  "DAQ Hardware",
  "Software Experience",
  "Installation and Deployment",
  "Engineering Services",
  "General Feedback",
];
