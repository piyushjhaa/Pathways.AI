import { NextResponse } from "next/server";
import { roleSkillProfiles } from "@/lib/skills";

type Job = {
  id: number | string;
  title: string;
  company_name: string;
  candidate_required_location: string;
  publication_date: string;
  url: string;
  tags?: string[];
};

let cache: { expiresAt: number; jobs: Job[] } | null = null;

function roleTokens(role: string) {
  const normalized = role.toLowerCase();
  const aliases: Record<string, string[]> = {
    "frontend engineer": ["frontend", "front-end", "react", "web developer"],
    "backend engineer": ["backend", "back-end", "node", "python", "java", "golang"],
    "full stack engineer": ["full stack", "full-stack", "frontend", "backend"],
    "mobile developer": ["mobile", "ios", "android", "react native", "flutter"],
    "qa engineer": ["qa", "quality assurance", "test engineer", "automation"],
    "site reliability engineer": ["site reliability", "sre", "reliability engineer"],
    "cloud engineer": ["cloud", "aws", "azure", "gcp"],
    "cybersecurity analyst": ["cybersecurity", "security analyst", "information security"],
    "network engineer": ["network engineer", "networking", "network administrator"],
    "software engineer": ["software engineer", "developer", "engineer"],
    "data analyst": ["data analyst", "analytics"],
    "data scientist": ["data scientist", "machine learning"],
    "data engineer": ["data engineer", "etl", "data pipeline"],
    "machine learning engineer": ["machine learning engineer", "ml engineer", "ai engineer"],
    "ai engineer": ["ai engineer", "machine learning", "llm"],
    "business intelligence analyst": ["business intelligence", "bi analyst", "power bi", "tableau"],
    "product manager": ["product manager", "product owner"],
    "project manager": ["project manager", "project management"],
    "program manager": ["program manager", "programme manager"],
    "business analyst": ["business analyst", "business analysis"],
    "product designer": ["product designer", "product design"],
    "ux designer": ["ux designer", "user experience"],
    "ui designer": ["ui designer", "user interface"],
    "digital marketing specialist": ["digital marketing", "marketing specialist"],
    "content writer": ["content writer", "copywriter", "content marketing"],
    "graphic designer": ["graphic designer", "visual designer"],
    "sales executive": ["sales executive", "sales representative", "account executive"],
    "account manager": ["account manager", "client manager"],
    "customer success manager": ["customer success", "client success"],
    "hr manager": ["hr manager", "human resources manager"],
    "recruiter": ["recruiter", "talent acquisition"],
    "financial analyst": ["financial analyst", "finance analyst"],
    "accountant": ["accountant", "accounting"],
    "operations manager": ["operations manager", "operations lead"],
    "supply chain analyst": ["supply chain", "logistics analyst"],
    "devops engineer": ["devops", "site reliability", "platform engineer", "infrastructure"],
  };
  const match = Object.entries(aliases).find(([key]) => normalized.includes(key));
  if (!match && Object.keys(roleSkillProfiles).some((key) => normalized.includes(key))) {
    return normalized.split(/\s+/).filter((word) => word.length > 2);
  }
  return match?.[1] || normalized.split(/\s+/).filter((word) => word.length > 2);
}

export async function GET(request: Request) {
  const role = new URL(request.url).searchParams.get("role")?.trim() || "software engineer";
  if (cache && cache.expiresAt > Date.now()) {
    const jobs = cache.jobs.filter((job) =>
      roleTokens(role).some((token) => `${job.title} ${job.tags?.join(" ")}`.toLowerCase().includes(token)),
    );
    return NextResponse.json({ jobs: jobs.slice(0, 12), cached: true });
  }

  try {
    const response = await fetch(
      "https://www.arbeitnow.com/api/job-board-api",
      { headers: { Accept: "application/json" }, cache: "no-store", signal: AbortSignal.timeout(8000) },
    );
    if (!response.ok) throw new Error(`Jobs provider returned ${response.status}.`);
    const data = (await response.json()) as {
      data?: Array<{
        slug: string;
        title: string;
        company_name: string;
        location: string;
        created_at: string;
        url: string;
        tags?: string[];
      }>;
    };
    const jobs = (data.data || []).map((job) => ({
      id: job.slug,
      title: job.title,
      company_name: job.company_name,
      candidate_required_location: job.location,
      publication_date: job.created_at,
      url: job.url,
      tags: job.tags,
    }));
    cache = { expiresAt: Date.now() + 60 * 60 * 1000, jobs };
    const filtered = jobs.filter((job) =>
      roleTokens(role).some((token) => `${job.title} ${job.tags?.join(" ")}`.toLowerCase().includes(token)),
    );
    return NextResponse.json({ jobs: filtered.slice(0, 12), cached: false });
  } catch {
    const fallback: Job[] = [
      {
        id: 1,
        title: `${role} · Live jobs temporarily unavailable`,
        company_name: "Jobs provider",
        candidate_required_location: "Worldwide",
        publication_date: new Date().toISOString(),
        url: `https://www.linkedin.com/jobs/search/?keywords=${encodeURIComponent(role)}`,
        tags: [],
      },
    ];
    return NextResponse.json({ jobs: fallback, fallback: true, error: "Live jobs are temporarily unavailable." });
  }
}
