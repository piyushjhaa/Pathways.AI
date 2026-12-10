export const roleSkillProfiles: Record<string, string[]> = {
  "frontend engineer": ["react", "typescript", "javascript", "html", "css", "accessibility", "jest", "graphql", "performance", "git"],
  "backend engineer": ["node.js", "python", "sql", "api design", "docker", "kubernetes", "redis", "system design", "git", "testing"],
  "full stack engineer": ["javascript", "typescript", "react", "node.js", "sql", "api design", "git", "testing", "docker", "system design"],
  "mobile developer": ["swift", "kotlin", "react native", "flutter", "mobile ui", "api integration", "testing", "git", "app store", "performance"],
  "web developer": ["html", "css", "javascript", "react", "responsive design", "accessibility", "git", "testing", "seo", "performance"],
  "qa engineer": ["test planning", "automation testing", "selenium", "playwright", "api testing", "jira", "regression testing", "performance testing", "git", "communication"],
  "site reliability engineer": ["linux", "aws", "kubernetes", "terraform", "monitoring", "incident response", "ci/cd", "networking", "python", "automation"],
  "cloud engineer": ["aws", "azure", "gcp", "terraform", "docker", "kubernetes", "networking", "security", "ci/cd", "linux"],
  "cybersecurity analyst": ["network security", "incident response", "siem", "risk assessment", "vulnerability management", "linux", "python", "identity and access management", "threat analysis", "compliance"],
  "network engineer": ["routing", "switching", "tcp/ip", "firewalls", "vpn", "dns", "network monitoring", "ccna", "troubleshooting", "security"],
  "data analyst": ["sql", "python", "excel", "tableau", "power bi", "statistics", "data visualization", "data cleaning", "communication"],
  "data scientist": ["python", "sql", "machine learning", "statistics", "pandas", "scikit-learn", "data visualization", "experimentation", "git"],
  "data engineer": ["python", "sql", "etl", "spark", "airflow", "data warehousing", "aws", "docker", "data modeling", "git"],
  "machine learning engineer": ["python", "machine learning", "deep learning", "pytorch", "tensorflow", "mlops", "sql", "data pipelines", "model evaluation", "docker"],
  "ai engineer": ["python", "machine learning", "llms", "rag", "prompt engineering", "pytorch", "api design", "vector databases", "evaluation", "mlops"],
  "business intelligence analyst": ["sql", "power bi", "tableau", "data modeling", "etl", "excel", "data visualization", "dax", "requirements gathering", "communication"],
  "product manager": ["product strategy", "roadmapping", "user research", "analytics", "stakeholder management", "prioritization", "agile", "communication"],
  "project manager": ["project planning", "risk management", "stakeholder management", "budgeting", "agile", "scrum", "jira", "communication", "reporting", "delivery"],
  "program manager": ["program strategy", "roadmapping", "stakeholder management", "risk management", "budgeting", "cross-functional leadership", "reporting", "delivery", "communication", "metrics"],
  "business analyst": ["sql", "excel", "requirements gathering", "process mapping", "stakeholder management", "jira", "data analysis", "communication"],
  "product designer": ["user research", "wireframing", "prototyping", "figma", "design systems", "usability testing", "information architecture", "interaction design", "accessibility", "communication"],
  "ux designer": ["user research", "information architecture", "wireframing", "prototyping", "figma", "usability testing", "interaction design", "accessibility", "design systems", "communication"],
  "ui designer": ["figma", "visual design", "typography", "color theory", "design systems", "prototyping", "responsive design", "accessibility", "interaction design", "collaboration"],
  "digital marketing specialist": ["seo", "sem", "content marketing", "google analytics", "social media", "email marketing", "conversion optimization", "campaign management", "copywriting", "reporting"],
  "content writer": ["copywriting", "content strategy", "seo", "editing", "research", "storytelling", "content management", "grammar", "analytics", "communication"],
  "graphic designer": ["adobe photoshop", "adobe illustrator", "figma", "branding", "typography", "layout", "color theory", "print design", "digital design", "communication"],
  "sales executive": ["lead generation", "prospecting", "crm", "negotiation", "pipeline management", "sales forecasting", "account management", "communication", "closing", "customer relationships"],
  "account manager": ["account management", "client relationships", "renewals", "upselling", "crm", "negotiation", "communication", "stakeholder management", "forecasting", "problem solving"],
  "customer success manager": ["customer onboarding", "relationship management", "retention", "crm", "account planning", "communication", "problem solving", "analytics", "upselling", "advocacy"],
  "hr manager": ["recruiting", "employee relations", "performance management", "hr policies", "talent management", "compensation", "onboarding", "communication", "compliance", "hr analytics"],
  "recruiter": ["sourcing", "screening", "interviewing", "ats", "candidate experience", "negotiation", "communication", "recruiting metrics", "employer branding", "stakeholder management"],
  "financial analyst": ["financial modeling", "forecasting", "excel", "variance analysis", "financial reporting", "valuation", "sql", "communication", "budgeting", "business analysis"],
  "accountant": ["bookkeeping", "financial reporting", "reconciliation", "tax", "audit", "excel", "gaap", "accounts payable", "accounts receivable", "attention to detail"],
  "operations manager": ["operations strategy", "process improvement", "kpi management", "budgeting", "supply chain", "vendor management", "team leadership", "analytics", "risk management", "communication"],
  "supply chain analyst": ["supply chain management", "inventory management", "forecasting", "sql", "excel", "procurement", "logistics", "data analysis", "supplier management", "reporting"],
  "devops engineer": ["aws", "azure", "docker", "kubernetes", "terraform", "ci/cd", "linux", "monitoring", "networking", "python"],
  "software engineer": ["data structures", "algorithms", "javascript", "python", "sql", "git", "testing", "api design", "system design"],
};

export const roleOptions = Object.keys(roleSkillProfiles).map((role) =>
  role.replace(/\b\w/g, (character) => character.toUpperCase()),
);

export const roleSectors = {
  "Technology & Engineering": [
    "Frontend Engineer", "Backend Engineer", "Full Stack Engineer", "Software Engineer",
    "Mobile Developer", "Web Developer", "QA Engineer", "Site Reliability Engineer",
    "Cloud Engineer", "Cybersecurity Analyst", "Network Engineer", "DevOps Engineer",
  ],
  "Data & AI": [
    "Data Analyst", "Data Scientist", "Data Engineer", "Machine Learning Engineer",
    "AI Engineer", "Business Intelligence Analyst",
  ],
  "Product & Business": [
    "Product Manager", "Project Manager", "Program Manager", "Business Analyst",
  ],
  "Design & Creative": [
    "Product Designer", "UX Designer", "UI Designer", "Graphic Designer",
  ],
  "Marketing & Content": [
    "Digital Marketing Specialist", "Content Writer",
  ],
  "Sales & Customer Success": [
    "Sales Executive", "Account Manager", "Customer Success Manager",
  ],
  "People & Operations": [
    "HR Manager", "Recruiter", "Operations Manager", "Supply Chain Analyst",
  ],
  "Finance": ["Financial Analyst", "Accountant"],
} as const;

export const sectors = Object.keys(roleSectors);

export function getRoleSkills(role: string) {
  const normalized = role.toLowerCase();
  const match = Object.entries(roleSkillProfiles).find(([key]) => normalized.includes(key));
  return match?.[1] || roleSkillProfiles["software engineer"];
}
