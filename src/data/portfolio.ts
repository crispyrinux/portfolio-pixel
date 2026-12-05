export interface NavItem {
  label: string;
  href: string;
}

export interface PersonalInfo {
  name: string;
  monogram: string;
  role: string;
  positioningTitle: string;
  brandingStatement: string;
  university: string;
  major: string;
  location: string;
  timezone: string;
  gpa: string;
  githubHandle: string;
  githubUrl: string;
  linkedinUrl: string;
  email: string;
  currentPortfolioUrl: string;
  resumeUrl: string | null;
  resumePlaceholderNote: string;
  aboutParagraphs: string[];
  areasOfInterest: string[];
}

export interface ExperienceItem {
  id: string;
  organization: string;
  position: string;
  timeline: string;
  location: string;
  isCurrent?: boolean;
  tier: "primary" | "milestone";
  summary: string;
  platformScope?: string[];
  responsibilities: string[];
  technologies: string[];
}

export type ProjectStatus = "Completed" | "In Development" | "Planned";
export type ProjectCategory = "distributed" | "backend" | "cloud-web3";

export interface ProjectItem {
  id: string;
  title: string;
  year: string;
  status: ProjectStatus;
  category: ProjectCategory;
  featuredTier: "flagship" | "archive";
  overview: string;
  problem: string;
  technicalApproach: string[];
  plannedDirections?: string[];
  technologies: string[];
  contribution: string;
  repoUrl: string | null;
  repoNote?: string;
  liveUrl: string | null;
  schematicKind?: "p2p-chunks" | "competition-ws" | "web3-ledger" | "aws-rehost";
}

export interface SkillDomain {
  id: string;
  domain: string;
  architecturalRole: string;
  items: {
    name: string;
    context: string;
  }[];
}

export interface EngineeringInterestNode {
  id: string;
  title: string;
  code: string;
  focusQuestion: string;
  explorationNotes: string;
  connectedIds: string[];
  relatedTools: string[];
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Technical Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export const PERSONAL_INFO: PersonalInfo = {
  name: "Hammam Muhammad Yazid",
  monogram: "HMY",
  role: "Backend Engineer & Systems Developer",
  positioningTitle:
    "Backend Engineer focused on Distributed Systems, Cloud Infrastructure, and Scalable Software.",
  brandingStatement:
    "I build backend systems and explore the engineering behind reliable, scalable, and distributed software.",
  university: "Universitas Gadjah Mada",
  major: "Computer Science",
  location: "Yogyakarta, Indonesia",
  timezone: "WIB (UTC+7)",
  gpa: "3.77 / 4.00",
  githubHandle: "crispyrinux",
  githubUrl: "https://github.com/crispyrinux",
  linkedinUrl: "https://www.linkedin.com/in/hammam-muhammad-yazid-14407b323",
  email: "hammammuhammady@gmail.com",
  currentPortfolioUrl: "https://crispyrinux.vercel.app",
  resumeUrl: null,
  resumePlaceholderNote:
    "[RESUME_PDF_PLACEHOLDER]: Place resume.pdf inside /public and set resumeUrl to '/resume.pdf' in src/data/portfolio.ts to enable direct PDF download.",
  aboutParagraphs: [
    "I am an undergraduate Computer Science student at Universitas Gadjah Mada in Yogyakarta with a primary focus on backend engineering and systems development. Rather than treating backend work as simple CRUD wiring, I focus on what happens underneath: data integrity, concurrency control, network transport, and clear API contracts.",
    "Across university organizations, competition infrastructure, and public-sector internship work, I have built REST and WebSocket services in Go and TypeScript, designed normalized relational schemas in PostgreSQL and MySQL, and integrated caching, background workflows, and on-chain state verification.",
    "Outside production API work, I learn by building systems from first principles: framing binary packets over TCP sockets, verifying chunked peer-to-peer transfers with cryptographic hashes, and testing how stateful services behave when moved onto cloud infrastructure.",
  ],
  areasOfInterest: [
    "Backend Engineering",
    "Distributed Systems",
    "Peer-to-Peer (P2P) Systems",
    "Cloud Computing & Infrastructure",
    "DevOps",
    "Web3 & Blockchain",
    "Software Architecture",
    "Network Engineering",
  ],
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "kominfo-kulon-progo",
    organization: "Dinas Komunikasi dan Informatika Kabupaten Kulon Progo",
    position: "Software Engineer Intern",
    timeline: "September 2026 - Present",
    location: "Kulon Progo, D.I. Yogyakarta",
    isCurrent: true,
    tier: "primary",
    summary:
      "Working within a six-person development team building a regional tourism information platform for the Kulon Progo Tourism Office, pairing backend implementation with direct client requirements discovery.",
    platformScope: [
      "Tourism destinations, objects, packages, and village tourism",
      "Public tourism information, galleries, and content management",
      "Domestic and international visitor statistics",
      "Regional revenue realization reporting and search",
    ],
    responsibilities: [
      "Designing and implementing backend APIs and relational database schemas for public tourism data and administrative workflows.",
      "Gathering business requirements directly through technical discussions with Tourism Office stakeholders and clients.",
      "Translating stakeholder reporting and content workflows into maintainable technical specifications and API contracts.",
      "Collaborating closely with frontend and UI/UX developers inside the six-person team to align data structures with interface needs.",
    ],
    technologies: ["Backend APIs", "Relational Databases", "System Architecture", "Requirements Engineering"],
  },
  {
    id: "joints-inspire-2026",
    organization: "JOINTS x INSPIRE 2026",
    position: "Backend Developer: Logic Competition Backend",
    timeline: "2026",
    location: "Yogyakarta, Indonesia",
    tier: "primary",
    summary:
      "Owned backend architecture and core competition logic for an online logic contest platform, handling real-time session state, automated grading, and concurrent team submissions.",
    responsibilities: [
      "Developed core Logic Competition backend services using Go and the Gin HTTP framework.",
      "Designed relational schemas and database queries with PostgreSQL and GORM for contests, team attempts, and question state.",
      "Implemented Redis caching and WebSocket real-time communication channels for live session synchronization.",
      "Integrated JWT-based authentication and role-scoped authorization with the main event backend.",
      "Engineered submission, automated grading, and attempt lifecycle workflows with strict transactional consistency under concurrent load.",
    ],
    technologies: ["Go", "Gin", "GORM", "PostgreSQL", "Redis", "WebSocket", "JWT"],
  },
  {
    id: "bem-km-ugm",
    organization: "BEM KM UGM",
    position: "Research & Development: Digital Product",
    timeline: "May 2025 - May 2026",
    location: "Yogyakarta, Indonesia",
    tier: "milestone",
    summary:
      "Contributed to digital product engineering and backend technology development within Universitas Gadjah Mada's central student executive organization.",
    responsibilities: [
      "Developed and maintained backend REST APIs for authentication, organizational operations, and campus event workflows.",
      "Managed relational database schemas and migrations using PostgreSQL and Prisma ORM.",
      "Coordinated API integration contracts with frontend student developers.",
    ],
    technologies: ["NestJS", "TypeScript", "PostgreSQL", "Prisma", "REST API"],
  },
  {
    id: "komatik-ugm",
    organization: "KOMATIK UGM",
    position: "Competitive Programming",
    timeline: "February 2025 - February 2026",
    location: "Yogyakarta, Indonesia",
    tier: "milestone",
    summary:
      "Active member of UGM's competitive programming community focused on algorithmic problem-solving, data structures, and runtime complexity analysis.",
    responsibilities: [
      "Practiced graph algorithms, dynamic programming, and data structure optimization for national programming contests.",
      "Collaborated in problem-solving training and peer discussion sessions on time and space complexity.",
    ],
    technologies: ["C++", "Algorithms", "Data Structures"],
  },
  {
    id: "omahti-ugm",
    organization: "OMAHTI UGM",
    position: "Backend Division",
    timeline: "December 2024 - Present",
    location: "Yogyakarta, Indonesia",
    isCurrent: true,
    tier: "milestone",
    summary:
      "Member of the backend engineering division at UGM's IT student organization, collaborating on internal software projects and peer technical growth.",
    responsibilities: [
      "Implemented backend services, RESTful endpoints, and database integrations across internal organizational projects.",
      "Participated in code reviews, architecture discussions, and backend study sessions with fellow division members.",
    ],
    technologies: ["Node.js", "Express.js", "NestJS", "PostgreSQL", "Git"],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "decentralized-p2p-file-sharing",
    title: "Decentralized P2P File Sharing",
    year: "2026",
    status: "In Development",
    category: "distributed",
    featuredTier: "flagship",
    overview:
      "A peer-to-peer file transfer system in Go exploring direct node-to-node transport, cryptographic peer identity, chunk integrity verification, and crash-resilient resumption without a central server.",
    problem:
      "Centralized file transfer services introduce single points of failure and relay bottlenecks, while raw socket transfers lack peer authentication, corruption detection, and interrupted-session recovery.",
    technicalApproach: [
      "Implemented in Go 1.24 with a custom 5-byte length-prefixed binary wire protocol over Mutual TLS 1.3 (ECDHE) and persistent Ed25519 PeerIDs.",
      "Deterministically splits files into 512 KB chunks verified against per-chunk and whole-file SHA-256 digests, storing bitfield state on disk so interrupted transfers resume with zero redundant chunk re-downloads.",
      "Combines local subnet mDNS peer discovery with direct IP:Port peering, UNIX CLI commands, and an embedded Go SSE telemetry dashboard.",
    ],
    plannedDirections: [
      "Distributed Hash Table (DHT) wide-area peer routing beyond local mDNS subnets",
      "QUIC multiplexed transport streams alongside TCP",
      "Concurrent multi-peer swarm chunk scheduling",
    ],
    technologies: ["Go", "TCP Sockets", "Cryptography", "mTLS 1.3", "SHA-256", "mDNS"],
    contribution:
      "Sole author of protocol framing, Ed25519/mTLS transport layer, 512 KB chunk staging engine, CLI interface, and integration test harness.",
    repoUrl: "https://github.com/crispyrinux/p2p-file-sharing",
    liveUrl: null,
    schematicKind: "p2p-chunks",
  },
  {
    id: "joints-inspire-logic-backend",
    title: "JOINTS x INSPIRE 2026: Logic Competition Backend",
    year: "2026",
    status: "Completed",
    category: "backend",
    featuredTier: "flagship",
    overview:
      "Online competition backend managing timed team attempts, submission lifecycles, automated answer grading, and live contest synchronization.",
    problem:
      "Timed logic competitions require strict state transitions, concurrent submission handling without race conditions, and immediate session feedback across participating teams.",
    technicalApproach: [
      "Built modular HTTP and real-time services in Go and Gin backed by PostgreSQL (GORM) transactions to prevent double-submissions or inconsistent score writes.",
      "Used Redis for fast session/contest state lookups and WebSocket channels for pushing live contest events to active participants.",
      "Integrated JWT authentication and authorization boundaries with the main JOINTS x INSPIRE platform backend.",
    ],
    technologies: ["Go", "Gin", "GORM", "PostgreSQL", "Redis", "WebSocket", "JWT"],
    contribution:
      "Backend Developer responsible for contest attempt workflows, automated grading logic, transactional consistency, Redis/WebSocket state updates, and service integration.",
    repoUrl: null,
    repoNote: "Private committee repository (architecture documented in case spec)",
    liveUrl: null,
    schematicKind: "competition-ws",
  },
  {
    id: "reflow-p2p-lending",
    title: "ReFlow",
    year: "2025",
    status: "Completed",
    category: "cloud-web3",
    featuredTier: "flagship",
    overview:
      "Blockchain-integrated P2P lending tokenization backend pairing an off-chain NestJS relational ledger with on-chain EVM smart contract verification.",
    problem:
      "Bridging tokenized lending workflows on-chain with traditional application users requires keeping off-chain relational balances consistent with asynchronous blockchain transactions.",
    technicalApproach: [
      "Architected a modular NestJS and TypeScript backend using PostgreSQL and Prisma ORM to maintain a normalized double-entry financial ledger.",
      "Integrated Viem for typed EVM smart contract interactions, transaction receipt verification, and state reconciliation between on-chain tokens and off-chain records.",
      "Enforced multi-role access control and JWT authentication pipelines across borrower and lender operations.",
    ],
    technologies: ["NestJS", "TypeScript", "PostgreSQL", "Prisma", "Viem", "Smart Contracts", "JWT"],
    contribution:
      "Backend engineer designing relational ledger schemas, JWT role-based access control, and Viem on-chain/off-chain reconciliation services.",
    repoUrl: "https://github.com/ReFloww/Backend",
    liveUrl: null,
    schematicKind: "web3-ledger",
  },
  {
    id: "gae-rehosting-aws",
    title: "GAE Rehosting on AWS Cloud",
    year: "2026",
    status: "Completed",
    category: "cloud-web3",
    featuredTier: "flagship",
    overview:
      "Cloud infrastructure and application deployment project rehosting a stateful web workload onto AWS EC2 while analyzing session state and horizontal scaling constraints.",
    problem:
      "Migrating stateful monolithic workloads across cloud environments exposes tight coupling between in-process memory sessions, relational database connectivity, and instance lifecycle management.",
    technicalApproach: [
      "Evaluated a stateful Node.js and MySQL baseline application (using HttpOnly cookie sessions and PBKDF2-SHA512 authentication) to map runtime, port, and persistence dependencies.",
      "Provisioned AWS cloud compute (EC2), network security rules, environment configuration, and MySQL connectivity to rehost the workload reliably.",
      "Documented operational trade-offs around in-memory session volatility during restarts and pathways toward externalized state for horizontal scaling.",
    ],
    technologies: ["AWS / EC2", "Node.js", "MySQL", "Computer Networking", "Git"],
    contribution:
      "Built the stateful Node.js/MySQL baseline service and executed cloud environment configuration, deployment verification, and architectural trade-off analysis.",
    repoUrl: "https://github.com/crispyrinux/Monolith-Statefull-App",
    repoNote: "Links to baseline stateful service repository; AWS deployment scripts private/course-scoped",
    liveUrl: null,
    schematicKind: "aws-rehost",
  },
  {
    id: "link-shortener",
    title: "Link Shortener",
    year: "2025",
    status: "Completed",
    category: "backend",
    featuredTier: "archive",
    overview:
      "URL shortening and redirection backend with Base62 slug generation, click telemetry, webhook billing, and containerized deployment.",
    problem:
      "High-read redirection services need low-overhead slug lookups alongside reliable analytics recording and subscription tier enforcement.",
    technicalApproach: [
      "Implemented RESTful URL management and Base62 short-code redirection in NestJS and TypeScript with Prisma ORM over PostgreSQL.",
      "Added click-tracking persistence, Midtrans payment webhook verification, and Dockerized configuration for reproducible deployment.",
    ],
    technologies: ["NestJS", "TypeScript", "PostgreSQL", "Prisma", "Docker", "REST API"],
    contribution:
      "Designed the database schema, REST API endpoints, redirection handler, click analytics tracking, and Docker setup.",
    repoUrl: "https://github.com/crispyrinux/Link-Shortener",
    liveUrl: null,
  },
  {
    id: "p2p-terminal-chat",
    title: "P2P Terminal Chat",
    year: "2025",
    status: "Completed",
    category: "distributed",
    featuredTier: "archive",
    overview:
      "Serverless peer-to-peer terminal chat application enabling direct encrypted messaging and file exchange over raw TCP sockets.",
    problem:
      "Understanding how real-time messaging works beneath high-level frameworks requires handling raw socket framing, peer connection state, and message encryption directly.",
    technicalApproach: [
      "Built direct peer-to-peer socket connections over TCP without a central message broker.",
      "Separated networking, cryptographic message protection, contact management, and CLI rendering into modular layers.",
    ],
    technologies: ["TypeScript", "Python", "TCP Sockets", "Cryptography", "Node.js"],
    contribution:
      "Designed and implemented the TCP socket protocol, peer connection manager, encrypted message flow, and terminal interface.",
    repoUrl: "https://github.com/crispyrinux/P2P-Terminal-Chat",
    liveUrl: null,
  },
  {
    id: "rice-disease-cbr",
    title: "Rice Disease CBR Expert System",
    year: "2026",
    status: "Completed",
    category: "backend",
    featuredTier: "archive",
    overview:
      "Diagnostic backend engine applying Case-Based Reasoning (CBR) and Nearest Neighbor similarity matching to identify rice crop pests and diseases.",
    problem:
      "Rule-only agricultural checklists struggle when field observations only partially match textbook symptoms; similarity-based retrieval provides transparent confidence scores against historical cases.",
    technicalApproach: [
      "Modeled weighted symptom vectors, historical disease cases, and consultation logs in PostgreSQL (NeonDB) via Prisma ORM.",
      "Implemented CBR retrieval and Nearest Neighbor similarity calculation in a TypeScript REST backend validated with Zod.",
    ],
    technologies: ["TypeScript", "Express.js", "NestJS", "Prisma", "PostgreSQL", "NeonDB"],
    contribution:
      "Engineered the relational knowledge-base schema, similarity scoring service, seed pipeline, and diagnostic REST endpoints.",
    repoUrl: "https://github.com/crispyrinux/Expert-System-CBR",
    liveUrl: null,
  },
  {
    id: "mail-sender",
    title: "Mail Sender",
    year: "2025",
    status: "Completed",
    category: "backend",
    featuredTier: "archive",
    overview:
      "Node.js batch email dispatch utility built to automate personalized sponsorship outreach for GMERS XVI.",
    problem:
      "Manual sponsorship outreach across dozens of external partners is error-prone and difficult to track consistently.",
    technicalApproach: [
      "Built a configurable Node.js mailer integrating Nodemailer SMTP transport and the Brevo transactional email SDK (@getbrevo/brevo).",
      "Structured recipient data and environment-driven credentials to dispatch templated outreach emails reliably from the CLI.",
    ],
    technologies: ["JavaScript", "Node.js"],
    contribution:
      "Built the dispatch script, SMTP/Brevo API transport configuration, and structured recipient data pipeline.",
    repoUrl: "https://github.com/crispyrinux/Mail-Sender",
    liveUrl: null,
  },
];

export const SKILL_DOMAINS: SkillDomain[] = [
  {
    id: "languages",
    domain: "Programming Languages",
    architecturalRole: "Systems, service logic, algorithmic problem-solving, and relational querying",
    items: [
      { name: "Go", context: "Concurrent services, TCP/mTLS networking, competition backends" },
      { name: "TypeScript", context: "Typed NestJS/Express APIs, Prisma data layers, Web3 services" },
      { name: "JavaScript", context: "Node.js HTTP servers, CLI automation, SMTP integrations" },
      { name: "C++", context: "Competitive programming, graph & dynamic programming algorithms" },
      { name: "Python", context: "Socket prototyping, scripting, data analysis" },
      { name: "Java", context: "Object-oriented foundations and coursework systems" },
      { name: "SQL", context: "Relational schema design, indexing, transactional queries" },
    ],
  },
  {
    id: "backend",
    domain: "Backend Development",
    architecturalRole: "HTTP/WebSocket frameworks, API design, ORM persistence, and service boundaries",
    items: [
      { name: "NestJS", context: "Modular backend architecture, guards, DI, RBAC" },
      { name: "Node.js", context: "Event-driven servers, raw HTTP/crypto/net modules" },
      { name: "Express.js", context: "Lightweight REST services and middleware pipelines" },
      { name: "Gin", context: "Low-overhead Go HTTP routing and contest APIs" },
      { name: "REST API", context: "Contract-first resource modeling, validation, status semantics" },
      { name: "WebSocket", context: "Bi-directional live competition and session events" },
      { name: "Prisma", context: "Schema migrations and type-safe PostgreSQL access" },
      { name: "GORM", context: "Transactional Go ORM operations and associations" },
    ],
  },
  {
    id: "databases",
    domain: "Databases & Storage",
    architecturalRole: "Relational consistency, distributed caching, and managed cloud persistence",
    items: [
      { name: "PostgreSQL", context: "Primary relational store for ledgers, contests, and apps" },
      { name: "MySQL", context: "Relational schemas and parameterized mysql2 queries" },
      { name: "Redis", context: "Fast session state and real-time pub/sub caching" },
      { name: "Supabase", context: "Managed Postgres infrastructure and storage" },
      { name: "NeonDB", context: "Serverless PostgreSQL branching and pooled connections" },
    ],
  },
  {
    id: "infra-devops",
    domain: "Infrastructure & DevOps",
    architecturalRole: "Containerization, cloud compute deployment, version control, and CI workflows",
    items: [
      { name: "Docker", context: "Reproducible service containers and local DB parity" },
      { name: "AWS / EC2", context: "Linux instance provisioning, security groups, app rehosting" },
      { name: "Vercel", context: "Web deployment and preview environments" },
      { name: "Railway", context: "Backend service and database hosting" },
      { name: "Git", context: "Branching workflows and collaborative code review" },
      { name: "GitHub Actions", context: "Automated build and test checks" },
    ],
  },
  {
    id: "systems-web3",
    domain: "Systems & Other Technologies",
    architecturalRole: "Low-level transport protocols, cryptographic verification, and on-chain state",
    items: [
      { name: "TCP Sockets", context: "Custom binary framing and direct P2P streams" },
      { name: "Computer Networking", context: "mDNS discovery, TLS 1.3 handshakes, subnet routing" },
      { name: "Cryptography", context: "Ed25519 identities, SHA-256 chunk hashes, PBKDF2" },
      { name: "JWT", context: "Stateless token auth and cross-service claims" },
      { name: "Viem", context: "Typed EVM RPC reads, contract calls, receipt checks" },
      { name: "Smart Contracts", context: "On-chain debt tokenization and off-chain sync" },
    ],
  },
];

export const ENGINEERING_INTERESTS: EngineeringInterestNode[] = [
  {
    id: "distributed-systems",
    title: "Distributed Systems",
    code: "SYS-01",
    focusQuestion: "How do independent nodes coordinate state and survive partial network or process failures?",
    explorationNotes:
      "Exploring state replication, idempotency, failure detection heartbeats, and crash-resilient recovery where network partitions and restarts are normal operating conditions.",
    connectedIds: ["p2p-networking", "backend-scalability", "system-design"],
    relatedTools: ["Go", "Redis", "TCP Sockets"],
  },
  {
    id: "p2p-networking",
    title: "Peer-to-Peer Networking",
    code: "NET-02",
    focusQuestion: "How can peers discover each other, authenticate identities, and exchange data without central relays?",
    explorationNotes:
      "Building custom length-prefixed binary wire protocols, Ed25519 peer identities, mTLS 1.3 transport channels, mDNS local discovery, and exploring DHT routing and QUIC streams.",
    connectedIds: ["distributed-systems", "blockchain-architecture"],
    relatedTools: ["Go", "TCP Sockets", "Cryptography"],
  },
  {
    id: "cloud-infrastructure",
    title: "Cloud Infrastructure",
    code: "CLD-03",
    focusQuestion: "What architectural assumptions break when moving stateful software onto cloud compute?",
    explorationNotes:
      "Studying Linux compute provisioning on AWS EC2, container boundaries with Docker, network security rules, and separating ephemeral compute from durable database and session layers.",
    connectedIds: ["system-design", "backend-scalability"],
    relatedTools: ["AWS / EC2", "Docker", "GitHub Actions"],
  },
  {
    id: "system-design",
    title: "System Design",
    code: "ARC-04",
    focusQuestion: "Where should boundaries sit between synchronous APIs, relational transactions, and async workers?",
    explorationNotes:
      "Practicing schema normalization, explicit API contracts, read/write path separation, and choosing boring, debuggable abstractions that match actual workload constraints.",
    connectedIds: ["distributed-systems", "cloud-infrastructure", "backend-scalability"],
    relatedTools: ["PostgreSQL", "NestJS", "Go"],
  },
  {
    id: "blockchain-architecture",
    title: "Blockchain Architecture",
    code: "WB3-05",
    focusQuestion: "How do off-chain relational backends stay consistent with deterministic on-chain state transitions?",
    explorationNotes:
      "Investigating event-driven receipt verification, double-entry off-chain ledgers, and reconciliation patterns between PostgreSQL services and EVM smart contracts.",
    connectedIds: ["p2p-networking", "distributed-systems"],
    relatedTools: ["Viem", "Smart Contracts", "Cryptography"],
  },
  {
    id: "backend-scalability",
    title: "Backend Scalability",
    code: "SCL-06",
    focusQuestion: "How do concurrency primitives, connection pooling, and caching keep latency predictable under contention?",
    explorationNotes:
      "Working with Go goroutines, transactional isolation in PostgreSQL, Redis hot-state caching, and WebSocket connection lifecycles during burst traffic such as timed competitions.",
    connectedIds: ["system-design", "cloud-infrastructure", "distributed-systems"],
    relatedTools: ["Go", "Gin", "PostgreSQL", "Redis"],
  },
];
