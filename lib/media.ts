/**
 * Every image used on the site.
 * - media: RotoAI product photos, app screens and brochure art (public/media)
 * - projects: images from RotoAI's own simulation models (public/projects)
 * - generated: AI-generated scenes used as background or sector imagery (public/generated)
 * - photos: stock photography used as background (public/photos, sources in SOURCES.md)
 * Never caption generated or stock images as RotoAI hardware, sites or projects.
 */
export type Photo = { src: string; alt: string };

const p = (file: string, alt: string): Photo => ({ src: `/photos/${file}`, alt });
const r = (file: string, alt: string): Photo => ({ src: `/media/${file}`, alt });
const d = (file: string, alt: string): Photo => ({ src: `/projects/${file}.jpg`, alt });
const g = (file: string, alt: string): Photo => ({ src: `/generated/${file}.jpg`, alt });

export const media = {
  visionDashboard: r("vision-dashboard.jpg", "RotoAI Vision showing a centrifugal pump layout with two live sensor channels"),
  visionAnnotated: r("vision-dashboard-annotated.jpg", "RotoAI Vision engine-room layout with current, vibration, temperature and oil-level channels"),
  visionLive: r("vision-live-monitor.jpg", "RotoAI Vision Live Monitor streaming eight DAQ channels, with minimum, maximum and RMS for each"),
  visionAnalytics: r("vision-analytics.jpg", "RotoAI Vision analytics screen plotting the envelope of an accelerometer channel"),
  visionUpload: r("vision-file-upload.jpg", "RotoAI Vision file upload screen with detected sensor channels"),
  daq: r("daq-8ch.jpg", "The RotoAI 8CH DAQ seen from above, with its OLED status display and eight input connectors"),
  daqReader: r("daq-reader.jpg", "RotoAI DAQ Reader window with sensor settings, session controls and five channel panels"),
  testRig: r("test-rig.jpg", "RotoAI in-house motor and bearing test setup"),
  machines: r("monitored-machines.jpg", "Illustration of pumps, motors and compressors with sensor positions marked"),
  indoorUnit: d("hvac-indoor-unit", "Split air conditioner indoor unit with simulated airflow streamlines running through it"),
  pumpCfd: r("pump-cfd.jpg", "Cutaway pump model with simulation results"),
  beamFem: r("cantilever-fem.png", "Finite-element model of a clamped ruler bending under a 50 gram weight, coloured by deflection from 0 at the clamp to 12.11 mm at the free end"),
  twinPump: r("digital-twin-pump.jpg", "Pump alongside its digital model"),
};

export const photos = {
  hero: g("hero-pump", "Pump and motor with vibration sensors on the bearing housings"),
  robotArm: p("robot-arm.jpg", "Industrial robot arm in a factory"),
  controlRoom: p("control-room.jpg", "Control room with consoles"),
  factory: p("factory-interior.jpg", "Industrial factory interior"),
  circuitBoard: p("circuit-board.jpg", "Close-up of a dark blue circuit board"),
  engineerLab: p("engineer-lab.jpg", "Engineer working on a laptop in a test lab"),
  engineersSite: p("engineers-site.jpg", "Engineers in hard hats on site"),
  processPlant: p("process-plant.jpg", "Process plant pipework and pumps"),
  cta: g("cta-coupling", "Shaft coupling and bearing housing with a vibration sensor"),
};

export const industryPhotos: Record<string, Photo> = {
  "Aerospace and Defence": g("aerospace", "Jet engine on a test stand"),
  "Oil and Gas": g("oil-gas", "Gas compressor and drive motor at a compressor station"),
  "Power Generation": g("power", "Steam turbine rotor in its open casing"),
  Manufacturing: g("manufacturing", "Machining centre spindle above a steel impeller"),
  "Marine and Offshore": g("marine", "Ship engine room with the propeller shaft and bearings"),
  "Heavy Machinery": g("heavy-machinery", "Slewing ring and hydraulic motors of an excavator"),
};

export const caseStudyArt: Record<string, Photo> = {
  "pump-line-condition-monitoring": media.visionLive,
  "needle-tissue-interaction": d("needle-tissue-interaction", "Finite-element model of a needle bending under load"),
  "rotating-components-optimisation": d("rotating-components-optimisation", "Finite-element model of a cupwheel on a flat workpiece"),
  "hvac-airflow-simulation": d("hvac-airflow-simulation", "CFD result on the fan and housing of a split air conditioner indoor unit"),
  "pump-vibration-analysis": d("pump-vibration-analysis", "Rotordynamic model of a pump shaft with discs and two bearings"),
};

/** Second image on a case study page. */
export const caseStudyExtraArt: Record<string, Photo> = {
  "pump-line-condition-monitoring": media.daq,
  "rotating-components-optimisation": d("cupwheel-load-setup", "Cupwheel model on a workpiece with its loads and supports marked"),
  "hvac-airflow-simulation": media.indoorUnit,
};

export const servicePhotos: Record<string, Photo> = {
  "predictive-maintenance": media.machines,
  "engineering-design-simulation": media.pumpCfd,
  "rotordynamic-vibration-analysis": industryPhotos["Power Generation"],
};

export const productPhotos: Record<string, Photo> = {
  daq: media.daq,
  vision: media.visionDashboard,
  "digital-twin": media.twinPump,
  deployment: media.machines,
};
