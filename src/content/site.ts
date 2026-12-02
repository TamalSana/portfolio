export interface Project {
  slug: string;
  name: string;
  tagline: string;
  year: string;
  featured: boolean;
  repoName: string;
  repoUrl?: string;
  liveUrl?: string;
  oneLiner: string;
  summary: string;
  detail: string;
  highlights: string[];
  stack: string[];
}

export interface Milestone {
  period: string;
  title: string;
  context: string;
  summary: string;
  highlights: string[];
}

export interface SkillGroup {
  group: string;
  items: string[];
}

export const profile = {
  name: "Tamal Sana",
  brandLeft: "tamal",
  brandRight: "sana",
  role: "CS Undergraduate",
  university: "VIT-AP University",
  year: "3rd Year · B.Tech CSE",
  location: "Vijayawada, India",
  email: "tamalsana23@gmail.com",
  resumeUrl: "/resume.pdf",
  status: "CS Undergrad · Open to internships & collabs",
  headlinePrefix: "Learning the stack, one",
  headlineAccent: "project",
  headlineSuffix: "at a time.",
  intro:
    "3rd-year Computer Science student at VIT-AP University. Building foundational web apps, Python utilities, and networking projects while sharpening full-stack and data skills.",
  socials: {
    github: "https://github.com/TamalSana",
    discord: "https://discord.gg/Amtal",
  },
} as const;

export const navLinks = [
  { href: "/projects", label: "Projects" },
  { href: "/experience", label: "Experience" },
  { href: "/resume", label: "Resume" },
] as const;

export const projects: Project[] = [
  {
    slug: "medicine-label-scanner",
    name: "Medicine Label Scanner",
    tagline: "Partial blister-pack label recovery & verification",
    year: "2025",
    featured: true,
    repoName: "medicine-label-scanner",
    oneLiner:
      "Addresses cut-strip medicine safety by scanning partial packaging or text to restore verified dosage, composition, warnings, and expiry details.",
    summary:
      "Addresses the safety hazard of cut-strip medicines with missing dosage or expiry details. Users scan partial packaging or search partial text to retrieve complete, verified pharmaceutical labels—restoring critical warnings, composition, and expiry dates for partially sold blister packs.",
    detail:
      "Built with a React and TypeScript capture/search frontend connected to a Python FastAPI backend and a PostgreSQL database of verified pharmaceutical label records.\n\nUploaded blister-pack images are preprocessed with NumPy and run through OCR text extraction to recover partial brand names, batch fragments, or salt strings. Fuzzy matching in Python and SQL resolves those fragments to complete drug records.\n\nThe response returns full dosage guidelines, active composition, contraindication warnings, and expiry tracking, packaged in Docker for portable deployment.",
    highlights: [
      "React + TypeScript mobile-friendly camera capture and partial-text search UI",
      "Python FastAPI service with NumPy image preprocessing and OCR fragment extraction",
      "PostgreSQL lookup resolving partial blister-pack text to verified drug composition and warnings",
      "Dockerized backend setup for consistent local and cloud hosting",
    ],
    stack: ["React", "TypeScript", "FastAPI", "Python", "PostgreSQL", "NumPy"],
  },
  {
    slug: "smart-iot-pillbox",
    name: "Smart IoT Pillbox",
    tagline: "ESP32-powered 8-compartment adherence tracker",
    year: "2025",
    featured: true,
    repoName: "smart-iot-pillbox",
    oneLiner:
      "A Wi-Fi-enabled 8-compartment pillbox using magnetic reed switches and an ESP32 to sync intake logs and missed-dose alerts to a web dashboard.",
    summary:
      "A Wi-Fi-enabled medication adherence tracker featuring eight compartments with sliding lids. Magnetic reed switches detect lid movements and send real-time signals to a power-bank-driven ESP32 microcontroller, syncing intake data to a cloud backend for live analytics and missed-dose alerts.",
    detail:
      "Firmware is written in C/Arduino for a power-bank-driven ESP32 wired to eight magnetic reed switches mounted beneath sliding compartment lids, using debounced GPIO interrupts to detect open/close events reliably.\n\nEach lid event is transmitted over Wi-Fi to a FastAPI backend backed by PostgreSQL for time-series adherence logs and Redis for tracking scheduled dose windows and missed-dose triggers.\n\nA React and TypeScript dashboard displays live compartment status, daily adherence streaks, and overdue medication alerts.",
    highlights: [
      "C/Arduino firmware on ESP32 monitoring 8 magnetic reed switches with debounced GPIO reads",
      "Real-time Wi-Fi event sync to a FastAPI backend with PostgreSQL persistence",
      "Redis-backed dose window tracking for missed-dose alert evaluation",
      "React + TypeScript dashboard showing live adherence analytics and compartment logs",
    ],
    stack: ["C / Arduino", "ESP32", "FastAPI", "PostgreSQL", "Redis", "React"],
  },
  {
    slug: "railway-station-navigator",
    name: "Railway Station Navigator",
    tagline: "OpenStreetMap indoor/outdoor station wayfinding",
    year: "2025",
    featured: true,
    repoName: "railway-station-navigator",
    oneLiner:
      "Real-time station wayfinding built on OpenStreetMap data to route commuters to specific train coaches, platforms, footbridges, and exits.",
    summary:
      "An indoor/outdoor wayfinding web application built using OpenStreetMap data to help commuters navigate complex railway stations. It maps platforms, footbridges, ticket counters, and exits, calculating the fastest, most accessible walking route to a user's specific train coach or station destination in real time.",
    detail:
      "Station geometry is extracted from OpenStreetMap node and way data using Python scripts to construct a weighted pedestrian graph connecting platforms, footbridges, stairs, ramps, ticket counters, and exits.\n\nA FastAPI routing service computes optimal walking paths in real time and supports an accessible-route filter that avoids stair-only edges in favor of ramps and lifts.\n\nThe Next.js and TypeScript frontend renders interactive station layouts, coach-position markers, and step-by-step walking directions.",
    highlights: [
      "Python graph builder converting OpenStreetMap station data into navigable indoor/outdoor nodes",
      "FastAPI shortest-path routing with toggleable step-free accessibility constraints",
      "Coach-level platform targeting alongside ticket counter, footbridge, and exit landmarks",
      "Responsive Next.js + TypeScript web interface built for quick mobile lookup",
    ],
    stack: ["Next.js", "TypeScript", "React", "Python", "FastAPI", "OpenStreetMap"],
  },
  {
    slug: "yt-lecture-to-pdf",
    name: "YT Lecture-to-PDF Converter",
    tagline: "Automated lecture frame capture & study PDF builder",
    year: "2025",
    featured: false,
    repoName: "yt-lecture-to-pdf",
    oneLiner:
      "Periodically captures frames from YouTube lectures, filters duplicate slides, and lets students curate notes before exporting a structured PDF.",
    summary:
      "Transforms long video lectures into concise, readable study notes. The tool periodically captures screenshots throughout a YouTube video and compiles them into a structured PDF, with an interactive interface for reviewing, filtering duplicate slides, and deleting irrelevant frames before export.",
    detail:
      "A Python processing backend periodically samples frames from lecture videos and uses NumPy array comparison to flag near-duplicate slides so repetitive talking-head or static frames are filtered early.\n\nThe extracted frames are stored in SQLite/local workspace state and served via FastAPI to a React and TypeScript review UI where students can delete irrelevant shots, adjust similarity thresholds, and compile a clean, structured PDF.",
    highlights: [
      "Python + NumPy frame sampling and similarity-based duplicate slide filtering",
      "FastAPI backend managing extraction jobs and PDF compilation",
      "React + TypeScript review grid to inspect, prune, and organize captured slides",
    ],
    stack: ["Python", "NumPy", "FastAPI", "React", "TypeScript", "SQLite"],
  },
  {
    slug: "ascii-art-cli",
    name: "Custom ASCII Art CLI",
    tagline: "Terminal image-to-ASCII converter",
    year: "2024",
    featured: false,
    repoName: "ascii-art-cli",
    oneLiner:
      "A lightweight CLI tool converting images into detailed ASCII art with custom palettes, resolution scaling, and contrast mapping.",
    summary:
      "A lightweight command-line interface tool that converts standard images into detailed ASCII art. Built for developers and terminal enthusiasts, it supports custom character palettes, adjustable resolution scaling, and contrast mapping directly within the terminal.",
    detail:
      "Written in Python with NumPy for fast pixel-matrix resizing, grayscale luminance conversion, and tunable contrast mapping.\n\nCLI flags let users specify output width, aspect-ratio correction for monospace terminal cells, contrast curves, and custom character palettes—rendering crisp ASCII art directly in Bash or saving to text files.",
    highlights: [
      "NumPy-accelerated image downsampling, luminance calculation, and contrast stretching",
      "Configurable character ramps, resolution scaling, and aspect-ratio compensation",
      "Scriptable Python/Bash CLI workflow with terminal preview and file export",
    ],
    stack: ["Python", "NumPy", "Bash", "CLI"],
  },
  {
    slug: "cn-file-transfer",
    name: "LAN File Request Client & Server",
    tagline: "Python TCP socket file-transfer utility",
    year: "2025",
    featured: false,
    repoName: "cn_project",
    repoUrl: "https://github.com/TamalSana/cn_project",
    oneLiner:
      "A Python TCP socket server and client that transfers lab writeups and Packet Tracer files over a local network.",
    summary:
      "Built for Computer Networks coursework to request and download lab writeups and .pkt/.cpt files across devices on the same LAN or between Windows and WSL.",
    detail:
      "This project implements a straightforward client-server file request workflow over raw TCP sockets in Python.\n\nThe server listens on port 9999, accepts relative file paths requested by the client, reads the target file from the lab subdirectories, and streams the contents back to the client's local recv-folder.\n\nIt was tested both locally on localhost, across separate LAN devices, and between Windows and WSL.",
    highlights: [
      "Server listens on TCP port 9999 for incoming file requests",
      "Supports relative path lookups for lab writeups and .pkt/.cpt files",
      "Saves downloaded files automatically into a local recv-folder",
      "Documented setup for same-machine, LAN, and Windows + WSL testing",
    ],
    stack: ["Python", "TCP Sockets", "Computer Networks", "CLI"],
  },
  {
    slug: "etch-a-sketch",
    name: "Etch-a-Sketch",
    tagline: "Interactive browser sketchpad",
    year: "2024",
    featured: false,
    repoName: "etch-a-sketch",
    repoUrl: "https://github.com/TamalSana/etch-a-sketch",
    oneLiner:
      "A browser drawing grid built with vanilla JavaScript, dynamic DOM manipulation, and CSS Grid/Flexbox.",
    summary:
      "An interactive sketchpad that dynamically generates variable-resolution pixel grids in the browser and tracks pointer movement to draw.",
    detail:
      "Built as a hands-on DOM and event-handling exercise without any frontend frameworks.\n\nUsers can sketch across cells on hover, clear the canvas, and adjust grid density while keeping cell sizing consistent inside a fixed container.",
    highlights: [
      "Dynamic N×N grid generation via JavaScript DOM APIs",
      "Responsive hover-based drawing and canvas reset",
      "Zero external dependencies or CSS frameworks",
    ],
    stack: ["JavaScript", "HTML5", "CSS3", "DOM"],
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

export const capabilities = [
  {
    title: "Full-Stack & Spatial Web",
    body: "Building responsive web applications with Next.js, TypeScript, React, FastAPI, and PostgreSQL—from OpenStreetMap station wayfinding to lecture study tools.",
  },
  {
    title: "Python, Vision & CLI Tooling",
    body: "Writing Python and NumPy pipelines for image preprocessing, OCR fragment matching, duplicate-frame filtering, and terminal tools like custom ASCII art generation.",
  },
  {
    title: "IoT & Systems Integration",
    body: "Connecting C/Arduino firmware on ESP32 microcontrollers to FastAPI backends, Redis alert queues, TCP socket utilities, and Dockerized services.",
  },
];

export const education = {
  program: "B.Tech in Computer Science & Engineering",
  institution: "VIT-AP University",
  period: "3rd Year Undergraduate",
  location: "Vijayawada, India",
  coursework: [
    "Data Structures & Algorithms",
    "Computer Networks",
    "Operating Systems",
    "Database Management Systems",
    "Object-Oriented Programming",
  ],
};

export const milestones: Milestone[] = [
  {
    period: "2025 — Present",
    title: "Core CS & Full-Stack Practice",
    context: "VIT-AP University · 3rd Year",
    summary:
      "Focusing on systems coursework, socket programming in Python, backend APIs, and building out a stronger portfolio of practical applications.",
    highlights: [
      "Built a TCP LAN file-transfer client/server in Python for Computer Networks labs",
      "Practicing backend & data tooling with FastAPI, Express, PostgreSQL, and Docker",
    ],
  },
  {
    period: "2024",
    title: "Frontend Foundations & Web Projects",
    context: "Self-paced Practice",
    summary:
      "Worked through core web development exercises covering semantic HTML, CSS Flexbox/Grid, and vanilla JavaScript DOM apps.",
    highlights: [
      "Shipped interactive DOM apps like Etch-a-Sketch and Python CLI tools",
      "Practiced Git workflows and responsive page layouts from scratch",
    ],
  },
  {
    period: "2023 — 2024",
    title: "Python & Geospatial Data Exercises",
    context: "Coursework & Notebooks",
    summary:
      "Explored Python programming, Jupyter Notebooks, and foundational geometric/data-processing libraries such as Pandas and Shapely.",
    highlights: [
      "Completed Python and GIS notebook exercises working with tabular and coordinate data",
    ],
  },
];

export const about = {
  lead: "3rd-year CS undergrad building fundamentals and shipping small, honest software.",
  paragraphs: [
    "I'm Tamal Sana, a Computer Science undergraduate at VIT-AP University in Vijayawada. Right now I'm focused on turning coursework and self-study into real, working software.",
    "Most of my public work so far spans vanilla JavaScript web apps, Python networking scripts, and data/ML notebooks. As I move through my third year, I'm expanding into full-stack TypeScript, backend APIs, and containerized deployments.",
    "This portfolio is intentionally minimal—a clean starting point I can keep updating as I build larger projects and gain internship experience.",
  ],
  facts: [
    { k: "University", v: "VIT-AP University" },
    { k: "Standing", v: "3rd Year B.Tech CS" },
    { k: "Location", v: "Vijayawada, India" },
    { k: "Languages", v: "English, Bengali, Hindi" },
  ],
  now: [
    "Looking for software engineering or web/Python internship opportunities",
    "Deepening TypeScript, React/Next.js, and backend database skills",
    "Turning coursework and side ideas into clean, documented GitHub projects",
  ],
};

export const skills: SkillGroup[] = [
  {
    group: "Languages",
    items: ["Python", "JavaScript", "TypeScript", "C", "SQL", "R", "Bash", "HTML5 / CSS3"],
  },
  {
    group: "Web & Backend",
    items: ["React", "React Native", "Next.js", "Node.js", "Express", "FastAPI"],
  },
  {
    group: "Data & ML",
    items: ["Pandas", "NumPy", "Scikit-Learn", "PyTorch", "Jupyter Notebook"],
  },
  {
    group: "Tools & Systems",
    items: ["PostgreSQL", "SQLite", "Redis", "Docker", "Nginx", "Git", "Linux (Ubuntu)", "Arduino / ESP32", "AWS"],
  },
];
