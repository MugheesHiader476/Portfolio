// Content taken from the GitHub account MugheesHiader476: repository READMEs, code,
// dependency files, commit history and contribution records (reviewed December 2026).
// Team projects describe only Mughees's part, except Ideon, which he built in full (confirmed by Mughees),
// and the water leak detector (Swagger627/Ai-Project), which he built as a pair with a teammate (confirmed by Mughees).
// Fine-tuning numbers come from Ideon's docs/training.md and eval/results (human-checked test set, December 4, 2026).
// Projects marked notOnGithub come from his CV; their source code isn't published.
export const profile = {
  name: "Mughees Hiader",
  role: "AI/ML Engineer",
  email: "mugheeshiader55@gmail.com",
  github: "https://github.com/MugheesHiader476",
  githubHandle: "MugheesHiader476",
  website: "https://mugheeshiader.vercel.app",
  location: "Pakistan",
  university: "FAST–NUCES Islamabad",
  cv: `${import.meta.env.BASE_URL}Mughees_Hiader_CV.pdf`,
};

export const focusAreas = [
  {
    label: "RAG & LLMs",
    icon: "brain",
    project: "FixFlow",
    detail: "Cited answers over your uploads, Gmail, Drive, GitHub and Slack.",
    context: "Currently building",
    tone: "blue",
  },
  {
    label: "Computer vision",
    icon: "eye",
    project: "Vehicle Damage Inspector",
    detail: "Spotting new damage on rental cars, with models being trained on Kaggle GPUs.",
    context: "In development",
    tone: "purple",
  },
  {
    label: "Full-stack",
    icon: "layers",
    project: "QareebGo",
    detail: "An Android marketplace for local shops, buyers and riders.",
    context: "In development",
    tone: "green",
  },
] as const;

export type ProjectCategory =
  | "AI & LLMs"
  | "Computer Vision"
  | "ML & IoT"
  | "Full-stack"
  | "Systems";
export type Project = {
  id: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  description: string;
  /** Solo, or the team size and the part attributed to Mughees. */
  role: string;
  tech: string[];
  details: string[];
  /** Two short bullets for the CV (scripts/build-cv.mjs); keep them in line with details. */
  cv: string[];
  visual: "retrieval" | "leaf" | "database" | "route" | "traffic" | "shield" | "tuning" | "signal";
  /** Overrides the illustration's caption and badge for this project. */
  caption: string;
  code: string;
  chip?: string;
  repo?: string;
  privateRepo?: boolean;
  notOnGithub?: boolean;
  live?: string;
  inProgress?: boolean;
  /** The larger project this one belongs to, shown as a reference on the card. */
  partOf?: string;
};

export const projects: Project[] = [
  {
    id: "fixflow",
    title: "FixFlow",
    subtitle: "A private, cited chat assistant over your own data",
    category: "AI & LLMs",
    description:
      "Ask questions across your uploads and selected Gmail, Google Drive, GitHub and Slack content, and get answers with source quotations you can inspect.",
    role: "Solo project",
    tech: ["Python", "FastAPI", "Next.js", "PostgreSQL", "pgvector", "Ollama", "Groq / xAI", "Clerk"],
    visual: "retrieval",
    caption: "CONNECT → PARSE → RETRIEVE → CITE",
    code: "RAG",
    repo: "https://github.com/MugheesHiader476/Fixflow-",
    inProgress: true,
    details: [
      "Native OAuth connectors for Gmail, Google Drive, GitHub and Slack, where the user chooses exactly which labels, folders, repositories or channels the assistant may read.",
      "Durable parsing pipeline: uploads and synced content go through a PostgreSQL job queue, inspection, optional OCR and quality checks into structure-aware passages.",
      "Lexical search plus hybrid RRF retrieval using pgvector and free local nomic-embed-text embeddings served by Ollama.",
      "A bounded tool-calling loop on Groq or xAI models that answers with quotations from the consulted sources, plus a golden-set RAG evaluation.",
      "Clerk authentication, per-owner access checks, Alembic migrations and an optional two-replica backend behind Nginx with Docker Compose.",
    ],
    cv: [
      "OAuth connectors for Gmail, Google Drive, GitHub and Slack, limited to the labels, folders, repositories or channels the user picks; uploads go through a PostgreSQL job queue with OCR and quality checks.",
      "Hybrid lexical + pgvector retrieval with RRF and local nomic-embed-text embeddings; a bounded tool-calling loop on Groq or xAI answers with source quotations, measured on a golden-set RAG evaluation.",
    ],
  },
  {
    id: "ideon",
    title: "Ideon",
    subtitle: "Discover, validate and build student project ideas",
    category: "AI & LLMs",
    description:
      "A multi-agent system that collects public product signals and returns an evidence-backed GO, PIVOT, NO-GO or INSUFFICIENT EVIDENCE verdict on a project idea.",
    role: "Designed and built end to end by me",
    tech: ["Python", "FastAPI", "React", "TypeScript", "Qwen2.5 + QLoRA", "Ollama", "Groq", "Kubernetes", "Jenkins"],
    visual: "database",
    caption: "SIGNALS → SCORES → VERDICT",
    code: "AGENTS",
    chip: "EVIDENCE · VERDICT",
    privateRepo: true,
    details: [
      "Scouts gather public signals from GitHub, Hacker News, Stack Overflow and Product Hunt and organise them into niches, trends and documented gaps.",
      "Discover mode: agents propose ideas from a student's profile, debate them and validate the survivors. Validate mode: scorers rate six dimensions with cited evidence.",
      "The language model never decides the verdict. Scores carry evidence ids and versioned rubrics, and plain code applies the gates and thresholds.",
      "Fine-tuned its own scorer: Qwen2.5-1.5B-Instruct with a QLoRA adapter, the only model whose scores pass the evidence rule (see the Ideon Scorer project).",
      "Retrieval, behaviour and verdict-tuning evaluations, each compared against a stored baseline and run nightly by Jenkins.",
      "Fifteen services on Kubernetes, one image per module, with probes, an autoscaled gateway, CronJobs and a default-deny NetworkPolicy that lets only the tool layer reach the internet.",
      "GitHub Actions runs lint and types, backend, verdict-engine and frontend tests, the retrieval quality gate, and a Docker build plus Trivy scan of every image on each pull request.",
      "React and TypeScript interface for profiles, Discover and Validate runs with live progress, idea versions and comparisons.",
    ],
    cv: [
      "Scouts collect signals from GitHub, Hacker News, Stack Overflow and Product Hunt; agents propose, debate and score ideas on six dimensions with cited evidence, and plain code, not the LLM, applies the verdict gates.",
      "15 services on Kubernetes with a default-deny NetworkPolicy; Jenkins runs nightly retrieval, behaviour and verdict evaluations against baselines; GitHub Actions runs tests, a retrieval quality gate and Trivy image scans.",
    ],
  },
  {
    id: "ideon-scorer",
    title: "Ideon Scorer",
    subtitle: "Fine-tuning a small model to score with evidence",
    category: "AI & LLMs",
    description:
      "QLoRA fine-tune of Qwen2.5-1.5B-Instruct for Ideon's rubric scoring. On 60 hand-checked test cases, 55 of its answers passed the evidence rule, against 0 for the base model and 0 for a hosted Groq model.",
    role: "Part of Ideon: I built the dataset, training, evaluation and serving",
    partOf: "Ideon",
    tech: ["Qwen2.5-1.5B", "QLoRA", "PEFT / TRL", "bitsandbytes", "Google Colab (T4)", "llama.cpp / GGUF", "Kubernetes"],
    visual: "tuning",
    caption: "LABEL → TRAIN → COMPARE → SERVE",
    code: "QLoRA",
    chip: "QLoRA · r16 · NF4",
    privateRepo: true,
    details: [
      "Goal: a cheaper, faster and more consistent scorer that follows the rubric format and cites its evidence, not a smarter model than a hosted one.",
      "Dataset: 444 labels of the form {score, confidence, evidence_ids, reason} over 74 student project ideas. Each draft was checked against the evidence rule, and I hand-checked 60 rows as the test set.",
      "Split by idea, so no test idea appears in training: 300 training, 138 validation and 60 human-checked test rows.",
      "Training on a Colab T4: 4-bit NF4 with double quantisation, LoRA rank 16 / alpha 32, loss on the answer only, base model and libraries pinned. It took about 35 minutes, and I kept the lowest validation-loss checkpoint (epoch 2 of 3).",
      "Results: 100% valid JSON and 55 of 60 answers accepted by the evidence rule. The base model and a hosted Groq model had 0 of 60 accepted, because Groq argued from the rubric instead of the cited passages.",
      "Honest limits: Groq's raw scores were closer to the human labels, and the fine-tuned model scores about 0.67 points high because it copied the bias of the rule-based label drafter. More human-corrected labels are the fix.",
      "Shipped: the adapter was merged and exported to a q8_0 GGUF (1.65 GB), served by its own model server in Kubernetes. Invalid answers are retried once, then fall back to the hosted model and the base model.",
    ],
    cv: [
      "Built a 444-label dataset over 74 ideas, split by idea (300 train / 138 validation / 60 hand-checked test rows), and trained on a Colab T4 with 4-bit NF4 and LoRA rank 16 / alpha 32.",
      "100% valid JSON and 55 of 60 answers accepted by the evidence rule, against 0 of 60 for the base model and a hosted Groq model; merged, exported to a q8_0 GGUF and served in Kubernetes with fallbacks.",
    ],
  },
  {
    id: "rahbar",
    title: "RAHBAR",
    subtitle: "Grounded answers from the university rulebooks",
    category: "AI & LLMs",
    description:
      "A RAG system that answers FAST–NUCES students' questions only from official university documents, citing document, section and page, and abstains when they don't cover the question.",
    role: "Team project: I built ingestion verification, the versioned retrieval index, the evaluation suite and query tracing",
    tech: ["Python", "FastAPI", "Chroma", "Ollama", "Redis", "Kubernetes"],
    visual: "retrieval",
    caption: "RETRIEVE → GENERATE → VERIFY CITATIONS",
    code: "RAG",
    repo: "https://github.com/Swagger627/rahbar",
    details: [
      "Pipeline: semantic cache → nomic-embed-text retrieval from Chroma → relevance floor → JSON-schema answer from llama3.2:3b → every citation checked against retrieved passages.",
      "My part: document verification and a versioned retrieval index, source page spans tracked through chunking, and ingest idempotency, deletion and restore checks.",
      "My part: versioned golden questions, retrieval/generation/perturbation evaluation, release thresholds and run-to-run comparison.",
      "My part: query traces covering guardrail actions and semantic-cache provenance, plus prompt reconstruction and replay.",
    ],
    cv: [
      "Pipeline: semantic cache, Chroma retrieval, a relevance floor, JSON-schema answers from llama3.2:3b, and every citation checked against the retrieved passages.",
      "My part: document verification and a versioned index with page spans, versioned golden-question evaluation with release thresholds, and query traces with replay.",
    ],
  },
  {
    id: "civicpulse",
    title: "CivicPulse",
    subtitle: "AI triage for municipal complaints",
    category: "AI & LLMs",
    description:
      "Citizens describe a problem in plain English or Roman Urdu; the backend assigns category, priority and a summary, falling back to keyword rules so an AI outage never blocks intake.",
    role: "Team of 2: about a third of the commits, including the initial backend, role-based access, CI and image security updates",
    tech: ["FastAPI", "React", "TypeScript", "PostgreSQL", "Redis", "Groq / Ollama", "Docker", "GitHub Actions"],
    visual: "shield",
    caption: "COMPLAINT → TRIAGE → OPERATIONS",
    code: "AI",
    chip: "TRIAGE · ACCESS",
    repo: "https://github.com/MugheesHiader476/CivicPulse",
    details: [
      "Swappable triage providers (Groq, local Ollama, keyword rules, deterministic CI provider) behind one interface, with rules as the safety fallback.",
      "Citizens see only their own reports; operators get a filtered board, controlled status transitions and cached city statistics. The API enforces the role split.",
      "Clerk authentication in deployed environments, Redis caching and submission limits, Alembic migrations and Prometheus metrics.",
      "Shipped with Docker Compose, Kubernetes manifests and protected GitHub Actions CI/CD.",
    ],
    cv: [
      "Swappable triage providers (Groq, Ollama, keyword rules) behind one interface, with rules as the fallback so an AI outage never blocks intake.",
      "Role-split API for citizens and operators, Clerk authentication, Redis caching and limits, Prometheus metrics, Docker Compose, Kubernetes and GitHub Actions CI/CD.",
    ],
  },
  {
    id: "speakeasy",
    title: "SpeakEasy AI",
    subtitle: "Recordings into transcripts and blog articles",
    category: "AI & LLMs",
    description:
      "Upload audio or video and get a transcript and a structured blog article, with recurring subscriptions for paid plans.",
    role: "Solo project",
    tech: ["Next.js", "TypeScript", "Groq Whisper", "Clerk", "Vercel Blob", "Neon PostgreSQL", "Safepay"],
    visual: "retrieval",
    caption: "AUDIO → TRANSCRIPT → ARTICLE",
    code: "AI",
    repo: "https://github.com/MugheesHiader476/SpeakeasyAI",
    live: "https://speakeasy-ai-ten.vercel.app",
    details: [
      "Groq Whisper transcription followed by structured blog generation.",
      "Private direct-to-Blob uploads up to 25 MB that bypass the Vercel Function body limit; recordings are deleted after processing.",
      "Basic and Pro recurring Safepay subscriptions with signed webhook verification and replay protection, stored in Neon PostgreSQL.",
    ],
    cv: [
      "Groq Whisper transcription and structured article generation, with private direct-to-Blob uploads up to 25 MB that are deleted after processing.",
      "Basic and Pro recurring Safepay subscriptions with signed webhook verification and replay protection, stored in Neon PostgreSQL.",
    ],
  },
  {
    id: "car-lense",
    title: "Vehicle Damage Inspector",
    subtitle: "Finding new damage on rental cars",
    category: "Computer Vision",
    description:
      "A baseline video is recorded at check-out; at check-in, an Android phone sweeps the car and flags damage that wasn't in the baseline.",
    role: "Solo project",
    tech: ["Python", "RF-DETR", "Kaggle GPUs", "Roboflow", "pytest"],
    visual: "traffic",
    caption: "BASELINE → CHECK-IN → NEW DAMAGE",
    code: "CV",
    chip: "DAMAGE SEGMENTATION",
    privateRepo: true,
    inProgress: true,
    details: [
      "Data pipeline that downloads public datasets, builds product and research views with a frozen test split, and runs an independent leakage and polygon check.",
      "Dataset EDA with embedding-based analysis and quality fixes, plus a licensing review that allows only permissively licensed models and data.",
      "Damage-segmentation training (RF-DETR) pushed to Kaggle GPU notebooks from the command line, and a Roboflow baseline for comparison.",
      "Currently in the data and training phase; the live phone inspection and cloud inference server are planned.",
    ],
    cv: [
      "Data pipeline with a frozen test split and independent leakage and polygon checks, embedding-based EDA, and a licensing review of models and data.",
      "RF-DETR damage segmentation trained on Kaggle GPUs from the command line and compared against a Roboflow baseline.",
    ],
  },
  {
    id: "leak-detector",
    title: "Water Leak Detection System",
    subtitle: "Finding and locating pipe leaks from vibration",
    category: "ML & IoT",
    description:
      "An ESP32 with ADXL345 accelerometers and a flow sensor listens to a water pipe. A Random Forest decides whether there is a leak and which of five sections it is in, shown live on a dashboard.",
    role: "Team of 2: built together with my teammate",
    tech: ["Python", "scikit-learn", "SciPy", "ESP32 (C++ / PlatformIO)", "ADXL345", "Streamlit", "pytest"],
    visual: "signal",
    caption: "VIBRATION → FEATURES → FOREST → SECTION",
    code: "IoT",
    chip: "LEAK · SECTION 3",
    privateRepo: true,
    inProgress: true,
    details: [
      "ESP32 firmware reads up to three ADXL345 sensors over SPI at 3200 samples per second from their FIFOs, counts flow-sensor pulses, and streams binary packets with counters and checksums, so lost packets are detected.",
      "Features per 1-second window: RMS and log energy in six frequency bands per axis, mean flow, and sensor-to-sensor loudness ratios that help locate the leak.",
      "Practised on a public dataset (Aghashahi et al., 2023), downsampled to the sensor's 3200 Hz. A random window split reached 0.965 accuracy, but grouped by experiment the model scored 0.805, about the same as always answering \"leak\" (0.801). The 0.965 came from data leakage: windows from the same experiment were in both train and test.",
      "Traced that the dataset's setup changed between classes: one sensor was 15–27 dB quieter in every band whenever a leak existed. That is a lab change, not leak sound, so the recording plan now randomises the order of runs.",
      "Six-class model (no leak, sections 1–5), tested by recording and by leaving a whole recording day out, with baselines, confusion matrices and a vibration-only vs vibration-plus-flow comparison.",
      "Live prediction in the terminal and a Streamlit dashboard: majority vote over 5 seconds, a pipe diagram with the predicted section, and serial, replay and simulate data sources.",
      "40 tests that run without hardware. The pipeline is complete; it is waiting for the physical rig, so there are no real-pipe results yet.",
    ],
    cv: [
      "ESP32 firmware streams up to three ADXL345 accelerometers over SPI at 3200 Hz in counted, checksummed packets; features are RMS and band energies, flow and sensor-to-sensor ratios per 1-second window.",
      "Showed that a 0.965 random-split score was data leakage (0.805 grouped by experiment, against a 0.801 baseline); six-class leak-section model tested on held-out recording days, live Streamlit dashboard and 40 tests.",
    ],
  },
  {
    id: "leafscan",
    title: "LeafScan AI",
    subtitle: "Rice leaf disease detection for farmers",
    category: "Computer Vision",
    description:
      "Farmers upload a rice leaf photo, a Roboflow model detects the disease, and the app suggests matching crop-protection products.",
    role: "Solo project",
    tech: ["Next.js", "TypeScript", "Express", "MongoDB", "Roboflow", "Zod", "Vitest"],
    visual: "leaf",
    caption: "IMAGE → DETECTION → GUIDANCE",
    code: "CV",
    repo: "https://github.com/MugheesHiader476/AI-Leaf-Scan-",
    details: [
      "Express API for safe image upload, Roboflow inference, a disease guide, prediction history and dashboard summaries.",
      "Product guidance mapped from detected diseases to Bayer Pakistan recommendations.",
      "Helmet, CORS, rate limiting and Zod validation; image bytes are held only temporarily and never stored in MongoDB.",
      "Next.js frontend with scan, dashboard, crop and guide pages, and Vitest and Supertest security tests.",
    ],
    cv: [
      "Express API with Roboflow inference, prediction history and product guidance mapped to Bayer Pakistan recommendations; Next.js frontend.",
      "Helmet, CORS, rate limiting and Zod validation, with images never stored; Vitest and Supertest security tests.",
    ],
  },
  {
    id: "qareebgo",
    title: "QareebGo",
    subtitle: "A district-level marketplace app for Pakistan",
    category: "Full-stack",
    description:
      "Verified local shops list products, buyers order, and verified riders, loader rickshaws and pickups deliver, all in one Android app.",
    role: "Solo project",
    tech: ["Expo / React Native", "NestJS", "Prisma", "PostgreSQL", "BullMQ", "Next.js", "pnpm monorepo"],
    visual: "route",
    caption: "SHOP → ORDER → DELIVERY",
    code: "APP",
    privateRepo: true,
    inProgress: true,
    details: [
      "Android app (Expo) with onboarding plus buyer, shop and rider shells.",
      "NestJS API with a background worker: login, staff auth, uploads and addresses on PostgreSQL through Prisma.",
      "Staff-only Next.js admin panel with two-step login, verification review, orders, deliveries, finance and an audit log.",
      "Shared packages for schemas, money handling and state machines, a typed API client and design tokens.",
    ],
    cv: [
      "Expo Android app with buyer, shop and rider shells, and a NestJS API with a BullMQ worker on PostgreSQL through Prisma.",
      "Staff-only Next.js admin panel (two-step login, verification, finance, audit log) and shared packages for schemas, money and state machines in a pnpm monorepo.",
    ],
  },
  {
    id: "oceanroute",
    title: "OceanRoute Nav",
    subtitle: "Maritime routing, built from the basics",
    category: "Systems",
    description:
      "A maritime navigation optimizer built with custom data structures, Dijkstra routing, and no STL.",
    role: "Solo project",
    tech: ["C++", "Custom data structures", "SFML / GLUT"],
    visual: "route",
    caption: "GRAPHS → PATHS → PREFERENCES",
    code: "C++",
    notOnGithub: true,
    details: [
      "Built a zero-STL maritime optimizer using custom graph, linked list, priority queue, and stack structures.",
      "Implemented Dijkstra routing, FIFO docking queues, multi-leg routes, subgraph filtering, and route preferences.",
    ],
    cv: [
      "Built a zero-STL maritime optimizer using custom graph, linked list, priority queue, and stack structures.",
      "Implemented Dijkstra routing, FIFO docking queues, multi-leg routes, subgraph filtering, and route preferences.",
    ],
  },
  {
    id: "traffic-simulator",
    title: "Traffic Intersection Simulator",
    subtitle: "Concurrency with coordination",
    category: "Systems",
    description:
      "Two concurrent intersections with ambulance priority, synchronized traffic flow, and race-condition prevention.",
    role: "Solo project",
    tech: ["C", "POSIX Threads", "Semaphores", "IPC"],
    visual: "traffic",
    caption: "THREADS · PRIORITY · SYNCHRONIZATION",
    code: "IPC",
    chip: "SYNCHRONIZED FLOW",
    notOnGithub: true,
    details: [
      "Simulated two concurrent intersections using pthreads, semaphores, and fork-based IPC pipes.",
      "Implemented ambulance priority, bounded parking, race-condition prevention, coordinated flow, and SIGINT shutdown.",
    ],
    cv: [
      "Simulated two concurrent intersections using pthreads, semaphores, and fork-based IPC pipes.",
      "Implemented ambulance priority, bounded parking, race-condition prevention, coordinated flow, and SIGINT shutdown.",
    ],
  },
  {
    id: "disaster-mis",
    title: "Smart Disaster Response MIS",
    subtitle: "Coordinating emergency response data",
    category: "Full-stack",
    description:
      "Emergency reports, rescue teams, warehouse inventory, hospital beds and finances in one system, with the business rules enforced in the database.",
    role: "Database course project",
    tech: ["SQL Server (T-SQL)", "Node.js", "Express", "JavaScript"],
    visual: "database",
    caption: "REPORT → DISPATCH → RECOVER",
    code: "SQL",
    repo: "https://github.com/MugheesHiader476/Smart-Disaster-Response-MIS",
    details: [
      "A 32-table schema across eight modules: RBAC, reporting, rescue, resources, medical, finance, workflow and audit.",
      "Five roles: administrator, emergency operator, field officer, warehouse manager and finance officer.",
      "Triggers deduct inventory on delivery, update hospital bed capacity and apply expenses to budgets, alongside views, indexes and ACID transactions.",
    ],
    cv: [
      "A 32-table schema across eight modules with five-role RBAC, views, indexes and ACID transactions, plus an Express API.",
      "Triggers deduct inventory on delivery, update hospital bed capacity and apply expenses to budgets.",
    ],
  },
];

export const additionalProjects: {
  title: string;
  tech: string;
  description: string;
  repo?: string;
}[] = [
  {
    title: "SecureStore POS",
    tech: "Electron · React · TypeScript · SQLite",
    description:
      "Desktop point-of-sale app for small shops with sales, inventory, users, reporting, audit logs and backups. An earlier version was built in C# / .NET 8 with Avalonia and EF Core.",
    repo: "https://github.com/MugheesHiader476/POS-System-",
  },
  {
    title: "CCTNS Case Operations Demonstrator",
    tech: "JavaScript · SonarQube",
    description:
      "Browser app for complaint registration, investigation stages, court entries and permission-filtered search, with an append-only audit trail, domain tests and SonarQube analysis.",
    repo: "https://github.com/MugheesHiader476/Complaint-Tracker-",
  },
  {
    title: "Weblate Quality Engineering",
    tech: "Python · pytest · Docker",
    description:
      "Team of 3 testing Weblate's translate-and-review workflows. My part: reproducible API integration tests and OpenAPI-driven equivalence-partitioning and boundary test generation.",
    repo: "https://github.com/Swagger627/SQE-Project-",
  },
  {
    title: "PX4 Airspeed Structural Testing",
    tech: "C++ · Coverage · MC/DC",
    description:
      "Team of 3 doing statement, branch and MC/DC coverage testing of the PX4-Autopilot v1.17.0 fixed-wing airspeed subsystem (private repository).",
  },
  {
    title: "Local LLM Deployment",
    tech: "Ollama · Linux / Ubuntu",
    description:
      "Installed, configured, and tested open-source models for offline inference. Worked with model storage, local ports, lifecycle management, and application-to-model runtime communication.",
  },
  {
    title: "Traffic Company Management",
    tech: "Java",
    description:
      "Built customer complaint tracking and case-information workflows, with review and justification records for structured follow-up.",
  },
  {
    title: "Containerized Application Environment",
    tech: "Docker · Containers · Networking",
    description:
      "Created reproducible environments using images and containers, with container networking, port mapping, volumes, and deployment-oriented workflows.",
  },
  {
    title: "UNO Card Game",
    tech: "C++",
    description:
      "A console UNO game written in C++ for Windows.",
    repo: "https://github.com/MugheesHiader476/UNO",
  },
  {
    title: "Brick Breaker",
    tech: "x86 Assembly",
    description:
      "Team of 4 building a Brick Breaker game in 16-bit x86 Assembly with VGA graphics.",
    repo: "https://github.com/MugheesHiader476/Brick-Breaker-",
  },
];

export const skillGroups = [
  {
    title: "AI engineering",
    icon: "brain",
    skills: [
      "RAG",
      "Hybrid retrieval (lexical + vector, RRF)",
      "Embeddings & vector databases",
      "LLM tool calling",
      "Multi-agent workflows",
      "RAG evaluation",
      "LLM fine-tuning (QLoRA / LoRA)",
      "Model evaluation & baselines",
      "Quantisation & GGUF export",
      "Local inference (Ollama)",
      "Object detection & segmentation",
      "Signal features & Random Forests",
      "Speech-to-text (Whisper)",
    ],
  },
  {
    title: "Programming languages",
    icon: "code",
    skills: [
      "Python",
      "TypeScript",
      "JavaScript",
      "SQL",
      "C#",
      "C++",
      "C",
      "Java",
      "x86 Assembly",
      "Bash",
    ],
  },
  {
    title: "Frameworks & data",
    icon: "database",
    skills: [
      "FastAPI",
      "Next.js",
      "React",
      "NestJS",
      "Express",
      "Expo / React Native",
      "Electron",
      "PostgreSQL & pgvector",
      "Chroma",
      "scikit-learn",
      "PEFT / TRL",
      "Redis",
      "MongoDB",
      "SQL Server",
    ],
  },
  {
    title: "Systems & fundamentals",
    icon: "cpu",
    skills: [
      "Data structures & algorithms",
      "OOP",
      "POSIX Threads",
      "Semaphores",
      "IPC",
      "ACID transactions",
      "RBAC",
      "SFML / GLUT",
      "ESP32 & SPI sensors",
    ],
  },
  {
    title: "Tools & platforms",
    icon: "terminal",
    skills: [
      "Docker & Compose",
      "Kubernetes",
      "GitHub Actions",
      "Groq / xAI APIs",
      "Roboflow",
      "Kaggle",
      "Google Colab",
      "Streamlit",
      "PlatformIO",
      "Clerk",
      "Vercel",
      "pytest / Vitest",
      "SonarQube",
      "Git / GitHub",
      "Linux",
    ],
  },
] as const;

export const education = {
  degree: "BS Software Engineering",
  institution: "FAST–NUCES · Islamabad",
  institutionFull: "National University of Computer and Emerging Sciences",
  date: "Expected 2028",
};

export const communityWork = {
  label: "Community-based work · Civics course project",
  title: "Wildlife preservation & awareness",
  place: "Islamabad Wildlife Park",
  description:
    "Completed field-based community work at Islamabad Wildlife Park through FAST–NUCES. Documented species at risk, researched conservation threats, and prepared practical policy recommendations.",
  tags: ["Field work", "Conservation research", "Public awareness"],
};

export const coursework = [
  "Data Structures",
  "Object-Oriented Programming",
  "Operating Systems",
  "Database Systems",
  "Software Design & Architecture",
  "Assembly Language Programming",
  "Civics",
];
