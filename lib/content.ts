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

/** RotoAI 8CH DAQ, from the product specification sheet used in RotoAI's 2026 decks. */
export const daqSpecs: [string, string][] = [
  ["Input channels", "8, sampled simultaneously"],
  ["Acquisition rate", "Up to 10 kS/s on every channel"],
  ["Input range", "±10 V"],
  ["Sensor support", "Up to 8 analogue sensors"],
  ["Acquisition modes", "Continuous and instantaneous"],
  ["Connectivity", "USB and Wi-Fi"],
  ["Time reference", "Timestamped data"],
  ["Display", "OLED status display"],
  ["Restart", "Dedicated reset button"],
  ["Power supply", "12 V DC"],
  ["Software", "RotoAI Vision"],
];

export const daqSignals = [
  { title: "Vibration", copy: "Acceleration, velocity or displacement from bearings, shafts and housings." },
  { title: "Electrical", copy: "Motor current and voltage, for load and phase-imbalance checks." },
  { title: "Temperature", copy: "Bearing, winding and surface temperature." },
  { title: "Pressure", copy: "Suction, discharge and line pressure on pumps and compressors." },
];

/** RotoAI DAQ Reader: acquisition software for National Instruments hardware. */
export const daqReaderFeatures = [
  "Works with NI-DAQmx devices such as the USB-6211 and cDAQ series",
  "Five channels at once, with live value, minimum, maximum and RMS",
  "Powers IEPE accelerometers and applies their sensitivity",
  "Timed runs that stop on their own",
  "Lower storage rate for tests that run for hours",
  "CSV export with millisecond timestamps",
];

export const visionCapabilities: { title: string; items: string[] }[] = [
  {
    title: "Live monitoring",
    items: ["All eight DAQ channels on one screen", "Minimum, maximum and RMS per channel", "Recording to saved sessions"],
  },
  {
    title: "Alerts on the layout",
    items: ["Sensors placed on a photo of your machine", "Warning and critical limits per sensor", "Alert history with value and duration"],
  },
  {
    title: "Time-domain analysis",
    items: ["RMS, peak and peak-to-peak", "Crest factor and envelope", "Trends for slow drift"],
  },
  {
    title: "Frequency analysis",
    items: ["FFT and power spectral density", "Amplitude and phase spectra", "Linear or decibel scale"],
  },
  {
    title: "Bearing and motor faults",
    items: ["BPFO, BPFI, BSF and FTF markers with harmonics", "Ball and cylindrical roller bearings", "Motor current and phase imbalance"],
  },
  {
    title: "Engineering reports",
    items: ["PDF report built from your analysis", "Statistics, charts and the marked-up layout", "Saved in a searchable library"],
  },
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

/** RotoAI's own bench demonstrator (December 2026 calibration and FEM report). Not client work. */
export const beamTwin: { modes: { title: string; copy: string }[]; specs: [string, string][]; results: [string, string][] } = {
  modes: [
    { title: "Weigh", copy: "Hang a weight on the end hook and the strain gauge reading tells the twin how heavy it is." },
    { title: "Locate", copy: "Tell the twin the weight, hang it anywhere along the beam, and it estimates where." },
    { title: "See inside", copy: "The model shows deflection, stress and clamp moment that a single gauge cannot measure directly." },
    { title: "Vibrate", copy: "Flick the free end and compare the measured natural frequencies with the ones the model predicts." },
  ],
  specs: [
    ["Beam", "Stainless steel ruler, 30 cm long, 23 × 1 mm section"],
    ["Sensor", "Strain gauge at the clamp, calibrated with known weights"],
    ["Acquisition", "RotoAI 8CH DAQ over USB, 500 samples per second"],
    ["Model", "Beam finite elements, one node per centimetre"],
  ],
  results: [
    ["End deflection, model", "12.1 mm"],
    ["End deflection, measured", "11 to 14 mm"],
    ["Highest stress, model", "37.7 MPa, 13% of yield"],
    ["Moment at the clamp, model", "0.145 N·m"],
  ],
};

export type CaseStudy = {
  slug: string;
  /** The kind of product the client makes. Published in place of the client name. */
  sector: string;
  title: string;
  focus: string;
  method: string;
  areas: string[];
  overview: string;
  challenge: string;
  objective: string;
  methodology: string[];
  outcome: string;
  /** Work still in progress. Shown on the page, and results are worded as interim. */
  ongoing?: boolean;
  /** Replaces the default image caption. */
  imageNote?: string;
};

/**
 * From the RotoAI project portfolio. Client names and measured figures are left
 * out on purpose: add them only once the client has approved it. The images in
 * public/projects come from RotoAI's own models, with client logos left out.
 */
export const caseStudies: CaseStudy[] = [
  // Keep this entry anonymous: no client name, plant photos, pump model or readings without approval.
  {
    slug: "pump-line-condition-monitoring",
    sector: "Car manufacturing",
    title: "Pump Line Health Monitoring",
    focus: "Monitoring a high-pressure pump line at a car plant with our own sensors, DAQ and software, to warn of wear before the line stops.",
    method: "Condition monitoring",
    ongoing: true,
    areas: ["Motor current analysis", "Vibration on the pump", "Machine-cycle recognition", "Fault indicators"],
    overview: "A car manufacturer asked for a way to spot faults building up in a high-pressure pump and its drive motors. We fitted sensors to the running line and recorded it with the RotoAI 8CH DAQ and RotoAI Vision.",
    challenge: "Pumps and motors wear gradually, with little to see from outside. Without data, maintenance follows the calendar or a breakdown, and an unplanned stop also stops the work the pump line feeds.",
    objective: "Give early warning of faults such as blockages, leaks, coupling problems and worn pump parts, without modifying the machine.",
    methodology: [
      "Clamp-on current sensors on the drive motor and inlet pump cables",
      "An accelerometer on the pump's valve casing",
      "Recordings on the working line with the RotoAI 8CH DAQ",
      "A reference DAQ recording the same motor current alongside ours",
      "Normal ranges and proposed warning limits for each signal",
    ],
    outcome: "The motor current shows each stage of the pump's working cycle clearly, and our DAQ's recording closely matched the reference system. The fault indicators are still proposals. A longer pilot is planned to build up the healthy baseline and confirm each one.",
    imageNote: "RotoAI Vision and the RotoAI 8CH DAQ, the software and hardware used in this project. The screen is an example recording, not this client's data. Client names and measured figures are not published.",
  },
  {
    slug: "needle-tissue-interaction",
    sector: "Medical devices",
    title: "Needle-Tissue Interaction Simulation",
    focus: "FEA simulation of a needle entering soft tissue, to study how it deforms and bends under load.",
    method: "FEA",
    areas: ["Structural deformation", "Bending response", "Material interaction modelling"],
    overview: "A finite-element study of how a needle penetrates soft tissue.",
    challenge: "Needle insertion involves large deformation and contact between materials of very different stiffness.",
    objective: "Understand the deformation and bending response of the needle and the material interaction during penetration.",
    methodology: ["Finite-element model of needle and tissue", "Material interaction modelling", "Evaluation of structural deformation and bending"],
    outcome: "A picture of how the needle bends and how the tissue around it deforms during penetration, so that design choices can be compared in simulation before parts are made.",
  },
  {
    slug: "rotating-components-optimisation",
    sector: "Cutting and grinding tools",
    title: "Performance Optimisation of Rotating Components",
    focus: "FEA study of how changes in geometry affect stress and power consumption in a cupwheel and a cutting blade.",
    method: "FEA",
    areas: ["Geometry optimisation", "Stress distribution", "Power consumption", "Fatigue analysis", "Experimental validation"],
    overview: "Geometry variations of a cupwheel and a cutting blade were evaluated with FEA.",
    challenge: "Geometry affects stress, fatigue life and the power a rotating cutting component draws.",
    objective: "Compare geometric variations and identify which perform better, validated against experiments.",
    methodology: ["FEA of geometric variants", "Stress distribution and fatigue evaluation", "Power-consumption assessment", "Experimental validation"],
    outcome: "A like-for-like comparison of the geometry variants on stress, fatigue and power consumption, backed by experimental validation.",
  },
  {
    slug: "hvac-airflow-simulation",
    sector: "Air conditioning",
    title: "HVAC System Simulation",
    focus: "CFD simulation of airflow and pressure in the indoor unit of a split air conditioner, validated against data.",
    method: "CFD",
    areas: ["Airflow dynamics", "Pressure distribution", "Simulation-to-experiment correlation", "Thermal efficiency"],
    overview: "A CFD study of airflow and pressure in the indoor unit of a split air conditioner.",
    challenge: "Airflow paths and pressure losses inside the unit influence its thermal performance.",
    objective: "Characterise airflow and pressure distribution and correlate the simulation with experiment.",
    methodology: ["CFD model of the indoor unit", "Airflow and pressure-distribution analysis", "Correlation with experiment"],
    outcome: "A validated model of airflow and pressure through the indoor unit, which can be used to assess changes to the air path.",
  },
  {
    slug: "pump-vibration-analysis",
    sector: "Pumps and turbomachinery",
    title: "Pump Vibration Analysis",
    focus: "Rotordynamic analysis of the vibration and stability of rotating pump systems under real operating conditions.",
    method: "Rotordynamics",
    areas: ["Critical speed", "Vibration characteristics", "System stability", "Mechanical failure risk"],
    overview: "Vibration analysis of rotating pump systems under operating conditions.",
    challenge: "Critical speeds and stability limits determine whether a pump can run safely across its operating range.",
    objective: "Determine critical speeds, vibration characteristics and stability, and what they imply for failure risk.",
    methodology: ["Rotor-bearing model of the pump", "Critical-speed and vibration-response analysis", "Stability assessment"],
    outcome: "The critical speeds, vibration behaviour and stability of the pump rotor, set against the conditions it runs in.",
  },
];

export type TeamMember = { name: string; role: string; background: string; expertise: string[]; photo: string };

export const team: TeamMember[] = [
  {
    name: "Madhusmita Mohanta",
    role: "Founder and Director",
    background: "MTech from IIT (ISM) Dhanbad. Previously a senior business coordinator.",
    expertise: ["FEM", "Corporate relations"],
    photo: "/team/madhusmita-mohanta.jpg",
  },
  {
    name: "Dr. Vijay Laxmi Mohanta",
    role: "Business Head",
    background: "PhD from IIT (ISM) Dhanbad. Previously a project scientist at CSIR-IITR.",
    expertise: ["Environmental engineering", "Water treatment", "Materials"],
    photo: "/team/dr-vijay-laxmi-mohanta.jpg",
  },
];

/** Grants, awards and incubation only. Commercial partners are not named here. */
export const milestones: { date: string; title: string; copy: string }[] = [
  { date: "April 2024", title: "TIDE 2.0 grant", copy: "First funding, after review by experts from MeitY Startup Hub and FITT, IIT Delhi." },
  { date: "November 2024", title: "Chunauti 9.0 winner", copy: "Incubated at STPI." },
  { date: "July 2025", title: "Oil India funding", copy: "Startup funding from Oil India Limited." },
  { date: "July 2025", title: "FITT incubation", copy: "Incubated at FITT, IIT Delhi." },
  { date: "November 2025", title: "SISFS funding", copy: "Startup India Seed Fund Scheme." },
  { date: "January 2026", title: "Samridhi 4.0", copy: "Funding through IIT Ropar." },
];

export const companyFacts: [string, string][] = [
  ["2024", "the year RotoAI started"],
  ["6+", "CFD and FEM projects delivered"],
  ["3", "in-house tools: DAQ, RotoAI Vision and DAQ Reader"],
  ["IIT Delhi", "incubated at FITT, Research and Innovation Park"],
];

export type Logo = { name: string; logo?: string; w?: number; h?: number };

/** Supporter logos as printed in the 2026 RotoAI brochure. */
export const portfolio: { institutional: Logo[]; ecosystem: Logo[] } = {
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

/** Case studies shown on each service page. */
export const serviceProjects: Record<string, string[]> = {
  "predictive-maintenance": ["pump-line-condition-monitoring", "pump-vibration-analysis"],
  "engineering-design-simulation": ["needle-tissue-interaction", "rotating-components-optimisation", "hvac-airflow-simulation"],
  "rotordynamic-vibration-analysis": ["pump-vibration-analysis", "pump-line-condition-monitoring"],
};
