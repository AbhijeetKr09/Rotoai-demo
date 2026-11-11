/**
 * Temporary stock photos (Unsplash License). None of these show RotoAI hardware,
 * software or projects. Replace each entry with an authentic RotoAI image.
 * Sources: public/placeholders/SOURCES.md
 */
export type Photo = { src: string; alt: string; real?: boolean };

const p = (file: string, alt: string): Photo => ({ src: `/placeholders/${file}`, alt: `${alt} (stock placeholder)` });

/** Authentic RotoAI material, taken from the 2026 brochure and product deck. No placeholder tag. */
const r = (file: string, alt: string): Photo => ({ src: `/media/${file}`, alt, real: true });

export const media = {
  visionDashboard: r("vision-dashboard.jpg", "RotoAI Vision showing a centrifugal pump layout with two live sensor channels"),
  visionAnnotated: r("vision-dashboard-annotated.jpg", "RotoAI Vision engine-room layout with current, vibration, temperature and oil-level channels"),
  visionUpload: r("vision-file-upload.jpg", "RotoAI Vision file upload screen with detected sensor channels"),
  daq: r("daq-8ch.jpg", "The RotoAI 8-channel DAQ with OLED display and eight input connectors"),
  testRig: r("test-rig.jpg", "RotoAI in-house motor and bearing test setup"),
  machines: r("monitored-machines.jpg", "Pumps, motors and compressors fitted with sensors"),
  pumpCfd: r("pump-cfd.jpg", "Cutaway pump model with simulation results"),
  twinPump: r("digital-twin-pump.jpg", "Pump alongside its digital model"),
};

export const photos = {
  hero: p("turbine-closeup.jpg", "Close-up of turbine blades"),
  robotArm: p("robot-arm.jpg", "Industrial robot arm in a factory"),
  controlPanel: p("control-panel.jpg", "Industrial machine control panel"),
  controlRoom: p("control-room.jpg", "Control room with consoles"),
  factory: p("factory-interior.jpg", "Industrial factory interior"),
  powerPlant: p("power-plant.jpg", "Power plant lit at night"),
  circuitBoard: p("circuit-board.jpg", "Close-up of a dark blue circuit board"),
  engineerLab: p("engineer-lab.jpg", "Engineer working on a laptop in a test lab"),
  engineersSite: p("engineers-site.jpg", "Engineers in hard hats on site"),
  laptopDashboard: p("laptop-dashboard.jpg", "Laptop showing a monitoring dashboard on the shop floor"),
  processPlant: p("process-plant.jpg", "Process plant pipework and pumps"),
};

export const industryPhotos: Record<string, Photo> = {
  "Aerospace and Defence": p("jet-engine.jpg", "Jet engine intake"),
  "Oil and Gas": p("refinery.jpg", "Refinery with storage tanks"),
  "Power Generation": p("power-plant.jpg", "Power plant lit at night"),
  Manufacturing: p("automation-cell.jpg", "Automated manufacturing cell"),
  "Marine and Offshore": p("cargo-ship.jpg", "Container ship at sea"),
  "Heavy Machinery": p("excavator.jpg", "Excavator on rocky ground"),
};

export const servicePhotos: Record<string, Photo> = {
  "predictive-maintenance": media.machines,
  "engineering-design-simulation": media.pumpCfd,
  "rotordynamic-vibration-analysis": p("turbine-bw.jpg", "Turbine blades in black and white"),
};

export const productPhotos: Record<string, Photo> = {
  daq: media.daq,
  vision: media.visionDashboard,
  "digital-twin": media.twinPump,
  deployment: p("process-plant.jpg", "Process plant pipework and pumps"),
};

export const caseStudyPhotos: Record<string, Photo> = {
  "needle-tissue-interaction": p("cad-screen.jpg", "Engineering model on a monitor"),
  "rotating-components-optimisation": p("machined-parts.jpg", "Machined parts on engineering drawings"),
  "hvac-airflow-simulation": p("hvac-ducts.jpg", "Ductwork inside a building"),
  "pump-vibration-analysis": p("pump-skid.jpg", "Industrial pump and motor skid"),
};
