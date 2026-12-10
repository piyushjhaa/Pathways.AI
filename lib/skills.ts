export const roleSkillProfiles: Record<string, string[]> = {
  "frontend engineer": ["react", "typescript", "javascript", "html", "css", "accessibility", "jest", "graphql", "performance", "git"],
  "backend engineer": ["node.js", "python", "sql", "api design", "docker", "kubernetes", "redis", "system design", "git", "testing"],
  "data analyst": ["sql", "python", "excel", "tableau", "power bi", "statistics", "data visualization", "data cleaning", "communication"],
  "data scientist": ["python", "sql", "machine learning", "statistics", "pandas", "scikit-learn", "data visualization", "experimentation", "git"],
  "product manager": ["product strategy", "roadmapping", "user research", "analytics", "stakeholder management", "prioritization", "agile", "communication"],
  "business analyst": ["sql", "excel", "requirements gathering", "process mapping", "stakeholder management", "jira", "data analysis", "communication"],
  "devops engineer": ["aws", "azure", "docker", "kubernetes", "terraform", "ci/cd", "linux", "monitoring", "networking", "python"],
  "software engineer": ["data structures", "algorithms", "javascript", "python", "sql", "git", "testing", "api design", "system design"],
};

export function getRoleSkills(role: string) {
  const normalized = role.toLowerCase();
  const match = Object.entries(roleSkillProfiles).find(([key]) => normalized.includes(key));
  return match?.[1] || roleSkillProfiles["software engineer"];
}
