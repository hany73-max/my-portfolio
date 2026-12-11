export const IDENTITY = {
  handle: "Hany El34ry",
  fullName: "Hany Ehab Elashry",
  nodeTag: "[ NODE 07 // NEO-GRID ]",
  roleBadge: "Machine Learning Engineer",
  heroLead:
    "Building ML pipelines, scientific simulations, and async Python backends—from first-principles math to live services.",
  email: "hanyelashry323@gmail.com",
  web3formsKey: "e97f660e-1614-45fa-b6a4-0cf00eb8e59d",
  cvUrl: "/Hany_Elashry_CV.pdf",
  cvDownloadName: "Hany_Elashry_CV.pdf",
  github: "https://github.com/hany73-max",
  githubLabel: "github.com/hany73-max",
  linkedin: "https://www.linkedin.com/in/hany-34ry/",
  linkedinLabel: "linkedin.com/in/hany-34ry",
  location: "Egypt · Remote",
};

export const NAV_LINKS = [
  { id: "about", label: "About" },
  { id: "credentials", label: "Credentials" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export const SYSTEM_SPECS = [
  ["ROLE", "Applied ML & Data Engineer"],
  ["STACK", "Python · PyTorch · XGBoost · FastAPI · PostgreSQL"],
  ["DOMAIN", "Space Systems · Radar DSP · Async Backends"],
  ["BASE", "Egypt · Remote-Ready"],
];

export const SKILL_BARS = [
  { label: "MACHINE LEARNING & VALIDATION", segments: 18, tag: "CORE" },
  { label: "PYTHON BACKENDS & DATA PIPELINES", segments: 17, tag: "PROD" },
  { label: "SCIENTIFIC COMPUTING & DSP", segments: 16, tag: "SPACE" },
  { label: "DEEP LEARNING & PYTORCH", segments: 14, tag: "ACTIVE" },
];

export const TIMELINE = [
  {
    period: "2026",
    title: "Data Engineering & ML Trainee",
    org: "Digital Egypt Pioneers Initiative (DEPI)",
    desc: "End-to-end ETL and distributed ML pipelines (Python, PostgreSQL, SQLAlchemy, PyTorch, Spark ML) with leakage-free temporal validation.",
  },
  {
    period: "2026",
    title: "Freelance Full-Stack & ML Developer",
    org: "Remote",
    desc: "Architected and shipped production web apps and ML services using FastAPI, Next.js, PostgreSQL, Railway, and Vercel.",
  },
  {
    period: "2023 — 2028 (Expected)",
    title: "B.Sc. Navigation & Space Technology",
    org: "Beni Suef University · GPA 3.7 / 4.0",
    desc: "Space Systems, Orbital Mechanics, Signal Processing, Advanced Physics & Applied Mathematics.",
  },
];

export const CERTIFICATIONS = [
  {
    title: "Data Engineering Track Certificate",
    org: "Digital Egypt Pioneers Initiative (DEPI) · 2026",
    status: "VERIFIED",
    link: "", // paste credential URL here when available
    variant: "e",
  },
  {
    title: "Neural Networks and Deep Learning",
    org: "DeepLearning.AI & Coursera (Andrew Ng) · 2026",
    status: "VERIFIED",
    link: "", // paste Coursera credential URL here when available
    variant: "b",
  },
  {
    title: "PyTorch for Deep Learning",
    org: "Zero to Mastery (Daniel Bourke) · 2026",
    status: "IN PROGRESS",
    link: "",
    variant: "d",
  },
];

export const PROJECTS = [
  {
    title: "Kessler-Shield",
    badge: "1:1300 IMBALANCE",
    variant: "",
    desc: "Orbital collision early-warning service on RTN telemetry using PR-threshold tuning and leakage-free conjunction grouping.",
    repoUrl: "https://github.com/hany73-max/kessler-shield",
    liveUrl: "https://kessler-shield-akmjrrdw9dsqfay8zvz33h.streamlit.app/",
    stack: "Python · XGBoost · FastAPI · Streamlit",
  },
  {
    title: "Sky-Spy",
    badge: "NASA 3RD PLACE",
    variant: "d",
    desc: "Classifies NASA Kepler candidates as confirmed exoplanets or false positives. Led team to 3rd place at Space Apps 2025.",
    repoUrl: "https://github.com/hany73-max/Sky-Spy-Exoplanet-Classifier",
    liveUrl:
      "https://sky-spy-exoplanet-classifier-fieyq4vefydjeewt36jgnv.streamlit.app/",
    stack: "Python · XGBoost · FastAPI · Streamlit",
  },
  {
    title: "GigRadar",
    badge: "130 PYTESTS",
    variant: "b",
    desc: "Async Python 3.13 job-monitoring backend built with SQLAlchemy 2.0, Alembic migrations, rate limiting, and circuit breakers.",
    repoUrl: "https://github.com/hany73-max/GigRadar",
    liveUrl: null,
    stack: "Python 3.13 · SQLAlchemy 2.0 · PostgreSQL · Alembic",
  },
  {
    title: "radar-dsp-core",
    badge: "96% CFAR RECALL",
    variant: "c",
    desc: "FMCW radar signal-processing pipeline extracting range-Doppler-angle data cubes with adaptive CFAR detection at Pfa = 5e-3.",
    repoUrl: "https://github.com/hany73-max/radar-dsp-core",
    liveUrl: null,
    stack: "Python · NumPy · SciPy · FMCW Radar",
  },
  {
    title: "PDE-Rover-Engine",
    badge: "6 EN/AR LABS",
    variant: "e",
    desc: "NumPy-only Laplace solver (Jacobi, Gauss-Seidel, SOR) for Mars rover harmonic path planning, verified against analytical solutions.",
    repoUrl: "https://github.com/hany73-max/PDE-Rover-Engine",
    liveUrl: null,
    stack: "Python · NumPy · Numerical PDEs · SOR",
  },
  {
    title: "The-ML-Blueprint",
    badge: "9,400+ WORDS",
    variant: "b",
    desc: "Core ML algorithms and neural-network backpropagation implemented from scratch in pure NumPy with full mathematical derivations.",
    repoUrl: "https://github.com/hany73-max/The-ML-Blueprint",
    liveUrl: null,
    stack: "Python · NumPy · Linear Algebra · Jupyter",
  },
];
