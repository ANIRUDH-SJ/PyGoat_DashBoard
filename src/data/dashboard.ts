export type Lab = {
  slug: string;
  title: string;
  category: string;
  accent: "cyan" | "lime" | "amber" | "violet" | "red";
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  status: "Solved" | "In Progress" | "Not Started";
  attempts: number;
  points: number;
  earned: number;
  estimate: string;
  cta: string;
  description: string;
  tags: string[];
};

export type CategorySummary = {
  id: string;
  name: string;
  solved: number;
  inProgress: number;
  total: number;
  tone: "red" | "amber" | "lime" | "cyan" | "violet";
  summary: string;
};

export type UserProfile = {
  name: string;
  rank: string;
  level: string;
  points: number;
  streak: number;
  completion: number;
  solvedLabs: number;
  totalLabs: number;
  strongestTrack: string;
  hintEfficiency: number;
  difficultyBreakdown: Array<{
    label: string;
    solved: number;
    total: number;
    tone: "lime" | "amber" | "red";
  }>;
};

export type Achievement = {
  icon: string;
  title: string;
  description: string;
};

export type ActivityItem = {
  title: string;
  meta: string;
  points: string;
};

export const profile: UserProfile = {
  name: "Anirudh SJ",
  rank: "Guardian",
  level: "Level 07 Operator",
  points: 870,
  streak: 6,
  completion: 38,
  solvedLabs: 9,
  totalLabs: 24,
  strongestTrack: "A03 Injection",
  hintEfficiency: 84,
  difficultyBreakdown: [
    { label: "Beginner", solved: 7, total: 8, tone: "lime" },
    { label: "Intermediate", solved: 2, total: 10, tone: "amber" },
    { label: "Advanced", solved: 0, total: 6, tone: "red" },
  ],
};

export const topStats = [
  { label: "Solved labs", value: "09", meta: "clean clears across 5 categories", tone: "lime" },
  { label: "In progress", value: "05", meta: "2 advanced blockers still open", tone: "amber" },
  { label: "Unstarted", value: "10", meta: "highest debt sits in A04 and SC", tone: "violet" },
  { label: "Total labs", value: "24", meta: "OWASP + supply chain coverage", tone: "cyan" },
] as const;

export const categories = [
  { id: "A01", name: "Broken Access Control" },
  { id: "A02", name: "Cryptographic Failures" },
  { id: "A03", name: "Injection" },
  { id: "A04", name: "Insecure Design" },
  { id: "A05", name: "Security Misconfiguration" },
  { id: "A06", name: "Vulnerable Components" },
  { id: "A07", name: "Authentication Failures" },
  { id: "A08", name: "Software & Data Integrity" },
  { id: "A09", name: "Logging Failures" },
  { id: "A10", name: "SSRF" },
  { id: "SC", name: "Supply Chain" },
] as const;

export const categorySummaries: CategorySummary[] = [
  {
    id: "A01",
    name: "Broken Access Control",
    solved: 2,
    inProgress: 0,
    total: 2,
    tone: "red",
    summary: "Fully cleared. You have strong access-control fundamentals and no open debt here.",
  },
  {
    id: "A02",
    name: "Cryptographic Failures",
    solved: 1,
    inProgress: 1,
    total: 3,
    tone: "amber",
    summary: "One active crypto lab remains. This is a good candidate for your next intermediate solve.",
  },
  {
    id: "A03",
    name: "Injection",
    solved: 3,
    inProgress: 1,
    total: 4,
    tone: "lime",
    summary: "Your strongest track. One advanced templating lab is the only blocker to full mastery.",
  },
  {
    id: "A04",
    name: "Insecure Design",
    solved: 0,
    inProgress: 0,
    total: 3,
    tone: "violet",
    summary: "Untouched category. This is the largest strategic blind spot in the current run.",
  },
  {
    id: "A05",
    name: "Security Misconfiguration",
    solved: 1,
    inProgress: 1,
    total: 3,
    tone: "cyan",
    summary: "Good start. You closed the intro lab but still have a high-value advanced scenario open.",
  },
  {
    id: "A06",
    name: "Vulnerable Components",
    solved: 0,
    inProgress: 0,
    total: 1,
    tone: "amber",
    summary: "A compact category with good proposal value because it maps well to modern software supply risks.",
  },
  {
    id: "A07",
    name: "Authentication Failures",
    solved: 1,
    inProgress: 0,
    total: 2,
    tone: "cyan",
    summary: "Strong beginner footing. The intermediate auth lab is still pending.",
  },
  {
    id: "A08",
    name: "Integrity Failures",
    solved: 0,
    inProgress: 0,
    total: 1,
    tone: "violet",
    summary: "Not started. Good opportunity to showcase modern package and build-chain security concepts.",
  },
  {
    id: "A09",
    name: "Logging Failures",
    solved: 1,
    inProgress: 0,
    total: 1,
    tone: "lime",
    summary: "Closed cleanly. Useful proof of breadth across both code and operational security topics.",
  },
  {
    id: "A10",
    name: "SSRF",
    solved: 0,
    inProgress: 1,
    total: 1,
    tone: "amber",
    summary: "One active lab remains. Solving this would improve your intermediate completion profile.",
  },
  {
    id: "SC",
    name: "Supply Chain",
    solved: 0,
    inProgress: 1,
    total: 3,
    tone: "violet",
    summary: "High strategic value for the proposal because it connects directly to PyGoat’s 2026 readiness story.",
  },
];

export const recommendations = [
  {
    title: "Template Injection",
    category: "A03",
    difficulty: "Advanced",
    reason: "Finishing this closes your strongest track and unlocks the Architect milestone.",
    action: "Resume lab",
  },
  {
    title: "Cryptographic Failures",
    category: "A02",
    difficulty: "Intermediate",
    reason: "One quick intermediate clear improves both coverage and streak momentum.",
    action: "Continue",
  },
  {
    title: "Insecure Design",
    category: "A04",
    difficulty: "Intermediate",
    reason: "This category is untouched and currently your largest conceptual gap.",
    action: "Start track",
  },
] as const;

export const recentActivity: {
  solved: ActivityItem[];
  active: ActivityItem[];
} = {
  solved: [
    { title: "Broken Access Control", meta: "1 attempt · 0 hints used", points: "+100" },
    { title: "BOLA / BOPLA", meta: "3 attempts · 1 hint used", points: "+120" },
    { title: "Sensitive Data Exposure", meta: "2 attempts · 1 hint used", points: "+80" },
    { title: "SQL Injection", meta: "3 attempts · 1 hint used", points: "+80" },
  ],
  active: [
    { title: "Cryptographic Failures", meta: "1 attempt · confidence medium", points: "Open" },
    { title: "Template Injection", meta: "5 attempts · high-value blocker", points: "Open" },
    { title: "XML External Entity", meta: "3 attempts · advanced track", points: "Open" },
    { title: "SSRF", meta: "2 attempts · one hint used", points: "Open" },
  ],
};

export const achievements: Achievement[] = [
  {
    icon: "A03",
    title: "Injection Specialist",
    description: "Cleared three injection labs and opened the advanced templating path.",
  },
  {
    icon: "6D",
    title: "Six-Day Streak",
    description: "Sustained momentum with consecutive progress across multiple categories.",
  },
  {
    icon: "A01",
    title: "Access Control Sweep",
    description: "Completed the entire Broken Access Control track end to end.",
  },
  {
    icon: "84%",
    title: "High Hint Efficiency",
    description: "Maintained strong solve quality with restrained hint usage.",
  },
];

export const labs: Lab[] = [
  {
    slug: "broken-access-control",
    title: "Broken Access Control",
    category: "A01",
    accent: "cyan",
    difficulty: "Beginner",
    status: "Solved",
    attempts: 1,
    points: 100,
    earned: 100,
    estimate: "18 min",
    cta: "Review",
    description: "Practice authorization bypasses and object-level access failures in a realistic learner flow.",
    tags: ["IDOR", "authorization", "core"],
  },
  {
    slug: "bola-bopla",
    title: "BOLA / BOPLA",
    category: "A01",
    accent: "cyan",
    difficulty: "Intermediate",
    status: "Solved",
    attempts: 3,
    points: 150,
    earned: 120,
    estimate: "35 min",
    cta: "Review",
    description: "API-oriented access-control lab focused on object and property level authorization mistakes.",
    tags: ["api", "object auth", "owasp"],
  },
  {
    slug: "cryptographic-failures",
    title: "Cryptographic Failures",
    category: "A02",
    accent: "amber",
    difficulty: "Intermediate",
    status: "In Progress",
    attempts: 1,
    points: 150,
    earned: 0,
    estimate: "28 min",
    cta: "Resume",
    description: "Work through weak crypto choices, unsafe key handling, and insecure data protection flows.",
    tags: ["crypto", "storage", "active"],
  },
  {
    slug: "sensitive-data-exposure",
    title: "Sensitive Data Exposure",
    category: "A02",
    accent: "amber",
    difficulty: "Beginner",
    status: "Solved",
    attempts: 2,
    points: 100,
    earned: 80,
    estimate: "20 min",
    cta: "Review",
    description: "Understand why sensitive data leaks happen even before complex cryptography is involved.",
    tags: ["privacy", "transport", "beginner"],
  },
  {
    slug: "sensitive-data-advanced",
    title: "Sensitive Data (Advanced)",
    category: "A02",
    accent: "amber",
    difficulty: "Intermediate",
    status: "Not Started",
    attempts: 0,
    points: 150,
    earned: 0,
    estimate: "32 min",
    cta: "Start",
    description: "Deeper scenario around flawed handling of secrets, stores, and unsafe data retrieval patterns.",
    tags: ["advanced data flow", "secrets", "pending"],
  },
  {
    slug: "sql-injection",
    title: "SQL Injection",
    category: "A03",
    accent: "lime",
    difficulty: "Beginner",
    status: "Solved",
    attempts: 3,
    points: 100,
    earned: 80,
    estimate: "24 min",
    cta: "Review",
    description: "Classic query manipulation lab with an intentionally vulnerable flow and mitigation contrast.",
    tags: ["database", "classic", "owasp"],
  },
  {
    slug: "xss",
    title: "Cross-Site Scripting",
    category: "A03",
    accent: "lime",
    difficulty: "Beginner",
    status: "Solved",
    attempts: 2,
    points: 100,
    earned: 100,
    estimate: "22 min",
    cta: "Review",
    description: "Reflected and stored XSS style patterns in a lightweight learning scenario.",
    tags: ["browser", "payloads", "frontend"],
  },
  {
    slug: "command-injection",
    title: "Command Injection",
    category: "A03",
    accent: "lime",
    difficulty: "Intermediate",
    status: "Solved",
    attempts: 4,
    points: 150,
    earned: 110,
    estimate: "30 min",
    cta: "Review",
    description: "Escalate from user input to shell execution and understand the trust boundary failure.",
    tags: ["shell", "backend", "validated"],
  },
  {
    slug: "template-injection",
    title: "Template Injection",
    category: "A03",
    accent: "lime",
    difficulty: "Advanced",
    status: "In Progress",
    attempts: 5,
    points: 200,
    earned: 0,
    estimate: "42 min",
    cta: "Resume",
    description: "High-value advanced lab focused on server-side template execution and sandbox escape reasoning.",
    tags: ["ssti", "advanced", "priority"],
  },
  {
    slug: "insecure-design",
    title: "Insecure Design",
    category: "A04",
    accent: "violet",
    difficulty: "Intermediate",
    status: "Not Started",
    attempts: 0,
    points: 150,
    earned: 0,
    estimate: "26 min",
    cta: "Start",
    description: "Scenario-driven lab about flawed workflows, missing abuse-case thinking, and broken assumptions.",
    tags: ["design", "threat modeling", "gap"],
  },
  {
    slug: "business-logic-flaws",
    title: "Business Logic Flaws",
    category: "A04",
    accent: "violet",
    difficulty: "Advanced",
    status: "Not Started",
    attempts: 0,
    points: 200,
    earned: 0,
    estimate: "40 min",
    cta: "Start",
    description: "Abuse a workflow that is technically valid but semantically unsafe for the business domain.",
    tags: ["workflow", "advanced", "pending"],
  },
  {
    slug: "security-misconfiguration",
    title: "Security Misconfiguration",
    category: "A05",
    accent: "cyan",
    difficulty: "Beginner",
    status: "Solved",
    attempts: 1,
    points: 100,
    earned: 100,
    estimate: "15 min",
    cta: "Review",
    description: "Find insecure defaults and understand why configuration mistakes create oversized blast radius.",
    tags: ["config", "hardening", "cloud"],
  },
  {
    slug: "xxe",
    title: "XML External Entity",
    category: "A05",
    accent: "cyan",
    difficulty: "Advanced",
    status: "In Progress",
    attempts: 3,
    points: 200,
    earned: 0,
    estimate: "36 min",
    cta: "Resume",
    description: "Advanced parser abuse scenario with data exfiltration and parser hardening lessons.",
    tags: ["xml", "parser", "advanced"],
  },
  {
    slug: "security-headers",
    title: "Security Headers",
    category: "A05",
    accent: "cyan",
    difficulty: "Beginner",
    status: "Not Started",
    attempts: 0,
    points: 100,
    earned: 0,
    estimate: "16 min",
    cta: "Start",
    description: "Short lab focused on browser-facing hardening controls and defense-in-depth reasoning.",
    tags: ["headers", "browser", "quick win"],
  },
  {
    slug: "outdated-components",
    title: "Outdated Components",
    category: "A06",
    accent: "amber",
    difficulty: "Intermediate",
    status: "Not Started",
    attempts: 0,
    points: 150,
    earned: 0,
    estimate: "24 min",
    cta: "Start",
    description: "Dependency-age and version-risk scenario that maps cleanly to modern maintenance problems.",
    tags: ["dependencies", "maintenance", "modern"],
  },
  {
    slug: "auth-failures",
    title: "Authentication Failures",
    category: "A07",
    accent: "red",
    difficulty: "Intermediate",
    status: "Not Started",
    attempts: 0,
    points: 150,
    earned: 0,
    estimate: "27 min",
    cta: "Start",
    description: "Investigate broken login and session assumptions in a more realistic auth flow.",
    tags: ["session", "identity", "pending"],
  },
  {
    slug: "broken-authentication",
    title: "Broken Authentication",
    category: "A07",
    accent: "red",
    difficulty: "Beginner",
    status: "Solved",
    attempts: 2,
    points: 100,
    earned: 80,
    estimate: "19 min",
    cta: "Review",
    description: "Introductory auth lab that teaches the basics of credential and session misuse.",
    tags: ["login", "basics", "solved"],
  },
  {
    slug: "software-integrity",
    title: "Software Integrity",
    category: "A08",
    accent: "violet",
    difficulty: "Intermediate",
    status: "Not Started",
    attempts: 0,
    points: 150,
    earned: 0,
    estimate: "31 min",
    cta: "Start",
    description: "Focus on update trust, artifact validation, and modern software delivery integrity issues.",
    tags: ["build", "integrity", "pending"],
  },
  {
    slug: "logging-monitoring",
    title: "Logging & Monitoring",
    category: "A09",
    accent: "lime",
    difficulty: "Beginner",
    status: "Solved",
    attempts: 1,
    points: 100,
    earned: 100,
    estimate: "17 min",
    cta: "Review",
    description: "Operational security lab showing how invisible failures become bigger incidents.",
    tags: ["ops", "detection", "solved"],
  },
  {
    slug: "ssrf",
    title: "SSRF",
    category: "A10",
    accent: "red",
    difficulty: "Intermediate",
    status: "In Progress",
    attempts: 2,
    points: 150,
    earned: 0,
    estimate: "33 min",
    cta: "Resume",
    description: "Pivot server-side requests into unexpected internal targets and metadata surfaces.",
    tags: ["network", "cloud", "active"],
  },
  {
    slug: "dependency-confusion",
    title: "Dependency Confusion",
    category: "SC",
    accent: "violet",
    difficulty: "Advanced",
    status: "In Progress",
    attempts: 1,
    points: 200,
    earned: 0,
    estimate: "38 min",
    cta: "Resume",
    description: "High-value supply-chain scenario tied closely to modern package ecosystem risk.",
    tags: ["supply chain", "registry", "2026"],
  },
  {
    slug: "package-injection",
    title: "Package Injection",
    category: "SC",
    accent: "violet",
    difficulty: "Advanced",
    status: "Not Started",
    attempts: 0,
    points: 200,
    earned: 0,
    estimate: "44 min",
    cta: "Start",
    description: "Explore poisoned package flows and the implications for trusted dependency pipelines.",
    tags: ["packages", "malicious publish", "advanced"],
  },
  {
    slug: "oss-library-attack",
    title: "OSS Library Attack",
    category: "SC",
    accent: "violet",
    difficulty: "Intermediate",
    status: "Not Started",
    attempts: 0,
    points: 150,
    earned: 0,
    estimate: "29 min",
    cta: "Start",
    description: "Connect open-source trust and ecosystem risk to practical learner workflows.",
    tags: ["oss", "trust", "ecosystem"],
  },
];
