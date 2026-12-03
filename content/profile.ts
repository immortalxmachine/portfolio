/**
 * Static profile content — everything on the site that is NOT a project.
 *
 * Projects are pulled live from GitHub (see `src/lib/github.ts`); this file is
 * the single source of truth for the about, skills, research, achievements and
 * leadership content. Edit this file and push to update the site.
 *
 * NOTE: `skillGroups[].skills[].topics` are GitHub repo topics. They power the
 * interactive "hover a skill → highlight matching projects" behaviour: a
 * project lights up when its topics intersect the hovered skill's topics.
 */

export interface SkillItem {
  name: string;
  /** GitHub topics that indicate a project uses this skill. */
  topics: string[];
}

export interface SkillGroup {
  name: string;
  skills: SkillItem[];
}

export interface TimelineItem {
  role: string;
  org: string;
  period: string;
  description?: string;
  kind: "internship" | "leadership" | "hackathon";
}

export interface ResearchItem {
  slug: string;
  title: string;
  venue: string;
  date: string;
  /** e.g. "Accepted", "Published". */
  status?: string;
  authors?: string;
  field: string;
  summary: string;
  abstract: string;
  highlights: string[];
  metrics?: { label: string; value: string }[];
  stack: string[];
  paperUrl: string;
  codeUrl?: string;
  modelUrl?: string;
  demoUrl?: string;
  /** Embeddable demo URL (iframe host), shown on the detail page. */
  embedUrl?: string;
  embedNote?: string;
}

export interface QuickFact {
  label: string;
  value: string;
}

export interface OpenSourceItem {
  project: string;
  tagline: string;
  role: string;
  prTitle: string;
  prNumber: number;
  status: string;
  mergedBy?: string;
  date: string;
  summary: string;
  details: string[];
  metrics: { label: string; value: string }[];
  stack: string[];
  repoUrl: string;
  prUrl: string;
  forkUrl?: string;
  issueUrl?: string;
}

export const profile = {
  name: "Adhithyaa V P",
  /** Used for the generated favicon / app icon. */
  initials: "AV",
  roleLine: "AI · Data · Software Engineering",
  /** Rotating typewriter phrases in the hero. */
  typewriter: [
    "I build ML models",
    "I build data pipelines",
    "I build full-stack apps",
  ],
  status: "Open to internships · Class of 2027",
  location: "Chennai, India",
  email: "adhithyaaparamasivam6489@gmail.com",
  /** Public resume asset, served from /public. */
  resumePath: "/Adhithyaa_VP_Resume.pdf",

  links: {
    github: "https://github.com/immortalxmachine",
    githubUser: "immortalxmachine",
    linkedin:
      "https://www.linkedin.com/in/adhithyaa-paramasivam-506578317/",
  },

  about: {
    headline:
      "I build end-to-end software, data and AI systems — from Java and Python APIs to data pipelines, ML models and Generative-AI apps.",
    body: `Final-year B.Tech Computer Science (AI & ML) student at SRM Institute of Science and Technology, Kattankulathur (Class of 2027). I build end-to-end software, data and AI systems, from Java and Python APIs to data pipelines, machine-learning models and Generative-AI apps. I research multi-modal deep learning and lead the SAP Tech Club at SRM, started in collaboration with SAP.`,
  },

  quickFacts: [
    { label: "Degree", value: "B.Tech CSE (AI & ML)" },
    { label: "University", value: "SRM IST, Kattankulathur" },
    { label: "Location", value: "Chennai, India" },
    { label: "Graduating", value: "Class of 2027" },
    { label: "Focus", value: "AI · Data · Software" },
  ] satisfies QuickFact[],

  skillGroups: [
    {
      name: "Programming Languages",
      skills: [
        { name: "Python", topics: ["python"] },
        { name: "Java", topics: ["java"] },
        { name: "SQL", topics: ["sql", "postgresql", "mysql"] },
        { name: "TypeScript", topics: ["typescript"] },
        { name: "JavaScript", topics: ["javascript", "typescript", "react"] },
      ],
    },
    {
      name: "Data Structures & Algorithms",
      skills: [{ name: "DSA", topics: ["dijkstra", "algorithms"] }],
    },
    {
      name: "Software Engineering",
      skills: [
        { name: "OOP", topics: ["java", "spring-boot"] },
        { name: "REST APIs", topics: ["fastapi", "spring-boot"] },
        { name: "Spring Boot", topics: ["spring-boot"] },
        { name: "Microservices", topics: ["microservices"] },
        { name: "Multithreading", topics: ["multithreading"] },
        { name: "TCP/UDP Sockets", topics: ["sockets", "networking"] },
        { name: "FastAPI", topics: ["fastapi"] },
        { name: "React.js", topics: ["react"] },
        { name: "JUnit", topics: ["junit", "spring-boot"] },
        { name: "pytest", topics: ["pytest"] },
      ],
    },
    {
      name: "SQL & Data",
      skills: [
        { name: "PostgreSQL", topics: ["postgresql"] },
        { name: "MySQL", topics: ["mysql"] },
        { name: "Supabase", topics: ["supabase"] },
        { name: "ETL pipelines", topics: ["etl", "elt", "data-engineering"] },
        { name: "pandas", topics: ["pandas"] },
        { name: "NumPy", topics: ["numpy"] },
        { name: "Power BI", topics: ["power-bi", "powerbi"] },
        { name: "Streamlit", topics: ["streamlit"] },
      ],
    },
    {
      name: "AI/ML & Generative AI",
      skills: [
        { name: "scikit-learn", topics: ["scikit-learn", "machine-learning"] },
        { name: "PyTorch", topics: ["pytorch", "deep-learning"] },
        { name: "CNNs", topics: ["cnn", "deep-learning"] },
        { name: "Transfer Learning", topics: ["transfer-learning"] },
        { name: "LangChain", topics: ["langchain"] },
        { name: "RAG", topics: ["rag", "retrieval-augmented-generation"] },
        { name: "FAISS", topics: ["faiss"] },
        { name: "Computer Vision", topics: ["computer-vision", "image-classification"] },
        { name: "Anomaly Detection", topics: ["anomaly-detection"] },
        { name: "Time-series Forecasting", topics: ["forecasting", "sarima"] },
      ],
    },
    {
      name: "Cloud & DevOps",
      skills: [
        { name: "Microsoft Azure", topics: ["azure"] },
        { name: "Docker", topics: ["docker"] },
        { name: "Kubernetes", topics: ["kubernetes"] },
        { name: "Git / GitHub", topics: ["git", "github"] },
        { name: "GitHub Actions CI/CD", topics: ["github-actions", "ci-cd"] },
        { name: "Linux", topics: ["linux"] },
      ],
    },
  ] satisfies SkillGroup[],

  /** Research papers, most recent first. Each gets a /research/[slug] detail page. */
  research: [
  {
    slug: "leakage-controlled-yolov8m-underwater-debris",
    title:
      "Leakage-Controlled Evaluation of a Two-Stage YOLOv8m Pipeline for Multi-Site Underwater Debris Detection",
    venue:
      "4th International Conference on Edge Computing and Applications (ICECAA 2026), Gnanamani College of Technology, Namakkal",
    date: "Dec 2026",
    status: "Accepted",
    authors: "Vijayalakshmi K, Karukamalesh R, Nitesh Viyas P, Adhithyaa V P",
    field: "Computer Vision · Object Detection",
    summary:
      "A two-stage YOLOv8m detector for ROV seabed imagery, evaluated with leakage, near-duplicate and label-purity audits so the reported accuracy can be trusted.",
    abstract:
      "Remotely operated vehicles surveying polluted seabeds produce more imagery than annotators can review, and underwater attenuation, turbidity and low contrast make detection harder than on land. This study adapts a COCO-pretrained YOLOv8m to the SeaClear Marine Debris Dataset (8,610 ROV frames, 31,555 instances, five Mediterranean and Adriatic sites) in two stages: broad adaptation, then a refinement stage with AdamW at an 8× lower learning rate and softer augmentation. The 40 source categories are consolidated into four coarse groups. We identify and correct a 500-image overlap between the training and validation partitions and report results on the 1,722 validation images that are disjoint from training. The refined detector reaches 0.938 mAP@0.50 and 0.707 mAP@0.50:0.95 at 61.5 FPS on a single 4 GB laptop GPU. Audits quantify the semantic impurity introduced by keyword-based category merging and show that about half of the validation frames have a near-identical training frame, so the figures are within-sequence estimates.",
    highlights: [
      "Found and corrected a 500-image train/validation overlap caused by a data-prep script that never cleared its output folders, and measured that it inflated mAP@0.50:0.95 by 2.69 points.",
      "Two-stage transfer learning for YOLOv8m: MuSGD broad adaptation, then AdamW refinement at an 8× lower rate with reduced mosaic and colour augmentation.",
      "A 64-bit perceptual-hash audit showed 50.4% of validation frames have a training frame within 8 bits. Results are reported as within-sequence estimates, not unseen-site performance.",
      "A label-purity audit of the 40 → 4 consolidation: 53% of the 'plastic' group is glass, fibre rope, ceramic or paper, and 'foam' is a living sponge.",
      "Real-time on commodity hardware: 16.3 ms per frame (61.5 FPS) and 9.2 h of training on one 4 GB laptop GPU, plus a Flask web app for upload, inference and per-group counts.",
      "A full open-source rebuild reproduces every audit exactly and reaches 0.954 mAP@0.50 / 0.737 mAP@0.50:0.95 on the leak-free split.",
    ],
    metrics: [
      { label: "mAP@0.50 (paper)", value: "0.938" },
      { label: "mAP@0.50:0.95 (paper)", value: "0.707" },
      { label: "Throughput", value: "61.5 FPS" },
      { label: "ROV frames", value: "8,610" },
    ],
    stack: [
      "YOLOv8m",
      "Ultralytics",
      "PyTorch",
      "Transfer Learning",
      "OpenCV",
      "Perceptual Hashing",
      "Flask",
      "SQLite",
      "Python",
    ],
    paperUrl:
      "https://drive.google.com/file/d/1au8-MliSrQa7LJpggS-K3vKixpDEJ2Yd/view?usp=sharing",
    codeUrl: "https://github.com/immortalxmachine/seaclear-yolov8m",
    modelUrl: "https://huggingface.co/immortalxmach/seaclear-yolov8m",
  },
  {
    slug: "plant-disease-detection-multimodal",
    title:
      "Plant Disease Detection Using Multi-Modal Deep Learning: CNN, Deep Neural Networks, and Environmental Insights",
    venue: "Dept. of CSE, MNNIT Allahabad, Prayagraj",
    date: "Sep 2026",
    field: "Multi-modal Deep Learning",
    summary:
      "Combines CNN leaf-image features with environmental data in a multi-modal deep neural network to classify crop diseases.",
    abstract:
      "Image-only crop-disease classifiers ignore the growing conditions that drive many diseases. This work studies whether pairing a leaf photo with its environmental context improves recognition. A convolutional branch extracts visual features from the leaf image while a dense branch encodes structured environmental signals; the two are fused inside a single deep neural network that predicts the disease class. The model is served as an interactive Hugging Face Spaces demo so a leaf image plus environmental inputs can be classified live.",
    highlights: [
      "Multi-modal architecture: a CNN image branch and a dense environmental-feature branch are fused in one deep neural network, rather than classifying from the leaf image alone.",
      "Studies the added value of environmental context (the growing conditions that drive many crop diseases) on top of standard image features.",
      "Deployed as a live, interactive demo on Hugging Face Spaces for real-time inference from a leaf photo and environmental inputs.",
      "Built with PyTorch and a transfer-learning CNN backbone for the vision branch.",
    ],
    stack: [
      "PyTorch",
      "CNNs",
      "Transfer Learning",
      "Multi-modal Fusion",
      "Deep Neural Networks",
      "Hugging Face Spaces",
      "Python",
    ],
    paperUrl:
      "https://drive.google.com/file/d/1wuB-3ly9aK8pTdfsaAZwiTh0_Zzl3_jy/view?usp=sharing",
    demoUrl:
      "https://huggingface.co/spaces/immortalxmach/plant-disease-detection",
    /** Embeddable HF Space URL (direct iframe host for the Space above). */
    embedUrl: "https://immortalxmach-plant-disease-detection.hf.space",
    embedNote:
      "Running on Hugging Face Spaces: upload a leaf image and environmental inputs to classify the disease.",
  },
  ] satisfies ResearchItem[],

  openSource: [
    {
      project: "Clipy",
      tagline: "The AI-native, open-source screen recorder (Rust + Tauri desktop app).",
      role: "Open-source contributor",
      prTitle: "fix(desktop): date local recordings by when they were made",
      prNumber: 346,
      status: "Merged",
      mergedBy: "merged by the maintainer, Shubham Agrawal",
      date: "Nov 2026",
      summary:
        "Fixed a date-tracking bug in Clipy's desktop app: local recordings were being dated by their last-processed time instead of when they were actually captured, so simply retrying a recording silently changed its date.",
      details: [
        "Root cause: the viewer's “Recording from {date}” label and the library row date both read from updated_at_ms, which every processing stage rewrites — so re-processing a recording a day later moved its date forward.",
        "Fix: both now derive from createdAtMs in the recording's metadata.json (written once when the capture stops), falling back to updated_at_ms for older recordings or ones still finalising.",
        "Centralised the rule into a single viewer::recorded_at_ms(...) used by both the viewer and the library listing, and refactored viewer::read into a read_folder(id, dir) that is unit-testable against a temp folder.",
        "Sorting and the 14-day expiry deliberately still use updated_at_ms — only the displayed date changed, exactly as the issue asked.",
        "Added four Rust tests (folder reading, fallback when metadata is missing, retried-recording dating) and verified the Windows build (cargo check) and the desktop TypeScript (tsc --noEmit).",
      ],
      metrics: [
        { label: "lines", value: "+129 / -6" },
        { label: "files", value: "4" },
        { label: "new tests", value: "4" },
        { label: "issue", value: "Closes #213" },
      ],
      stack: ["Rust", "Tauri", "TypeScript", "React"],
      repoUrl: "https://github.com/clipy-recorder/clipy",
      prUrl: "https://github.com/clipy-recorder/clipy/pull/346",
      forkUrl: "https://github.com/immortalxmachine/clipy",
      issueUrl: "https://github.com/clipy-recorder/clipy/issues/213",
    },
  ] satisfies OpenSourceItem[],

  achievements: [
    { label: "Top 5, HackStreet hackathon", date: "Mar 2025" },
    { label: "Top 10, Product 101 Hackathon", date: "Mar 2025" },
    { label: "Top 10, Webathon", date: "Mar 2025" },
  ],

  /** Experience & leadership timeline (internships first, then most recent). */
  timeline: [
    {
      role: "Software Development Intern",
      org: "AICharge Labs",
      period: "Nov 2026 – Present",
      description:
        "Remote software-development internship, reporting to the Engineering Lead.",
      kind: "internship",
    },
    {
      role: "AI/ML Intern",
      org: "Excelacom Technologies",
      period: "Dec 2025 – Jan 2026",
      description:
        "Worked on an Artificial Intelligence & Machine Learning project; recognised for strong technical skills and professionalism.",
      kind: "internship",
    },
    {
      role: "President, SAP Tech Club",
      org: "SRM IST",
      period: "Feb 2026 – Oct 2026",
      description:
        "Lead the SAP Tech Club, started in collaboration with SAP.",
      kind: "leadership",
    },
    {
      role: "PR Member, CINTEL Association",
      org: "SRM IST",
      period: "Oct 2025 – Jun 2026",
      kind: "leadership",
    },
    {
      role: "Volunteer, Discipline Team",
      org: "Directorate of Student Affairs, SRM IST",
      period: "Jan 2025 – Present",
      kind: "leadership",
    },
    {
      role: "Top 5 — HackStreet Hackathon",
      org: "Hackathon",
      period: "Mar 2025",
      kind: "hackathon",
    },
    {
      role: "Top 10 — Product 101 Hackathon",
      org: "Hackathon",
      period: "Mar 2025",
      kind: "hackathon",
    },
    {
      role: "Top 10 — Webathon",
      org: "Hackathon",
      period: "Mar 2025",
      kind: "hackathon",
    },
  ] satisfies TimelineItem[],
} as const;

/** Ordered nav sections. `id` must match each section's DOM id. */
export const sections = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "research", label: "Research" },
  { id: "open-source", label: "Open Source" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
] as const;

export type SectionId = (typeof sections)[number]["id"];
