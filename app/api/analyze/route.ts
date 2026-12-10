import { NextResponse } from "next/server";
import { getRoleSkills } from "@/lib/skills";

type Analysis = {
  atsScore: number;
  matchScore: number;
  foundSkills: string[];
  missingSkills: string[];
  wordCount: number;
  issues: string[];
  strengths: string[];
};

function analyzeResume(text: string, role: string): Analysis {
  const normalized = text.toLowerCase().replace(/[^a-z0-9+#./ -]/g, " ");
  const skills = getRoleSkills(role);
  const foundSkills = skills.filter((skill) => normalized.includes(skill));
  const missingSkills = skills.filter((skill) => !normalized.includes(skill));
  const matchScore = Math.round((foundSkills.length / skills.length) * 100);
  const wordCount = text.split(/\s+/).filter(Boolean).length;
  const hasMetrics = /\b\d+(?:%| percent)|\b\d+\s*(k|million|users|customers)\b/i.test(text);
  const hasEmail = /\b[\w.+-]+@[\w.-]+\.[a-z]{2,}\b/i.test(text);
  const hasPhone = /\b(?:\+?\d[\d\s().-]{7,}\d)\b/.test(text);
  const hasSections = /(experience|education|skills|projects)/i.test(text);
  const atsScore = Math.max(
    0,
    Math.min(
      100,
      Math.round(
        18 +
          matchScore * 0.45 +
          (hasMetrics ? 12 : 0) +
          (hasEmail && hasPhone ? 8 : 0) +
          (hasSections ? 10 : 0) +
          (wordCount >= 250 && wordCount <= 900 ? 7 : 0),
      ),
    ),
  );
  const issues = [
    ...(!hasMetrics ? ["Add measurable outcomes such as percentages, revenue, users or time saved."] : []),
    ...(!hasSections ? ["Use clear Experience, Skills, Education and Projects headings."] : []),
    ...(wordCount < 250 ? ["The resume is quite short for a detailed role match."] : []),
    ...(wordCount > 900 ? ["Consider trimming repetition to keep the resume concise."] : []),
  ];
  const strengths = [
    ...(hasMetrics ? ["Your resume includes measurable evidence."] : []),
    ...(foundSkills.length > 0 ? [`${foundSkills.length} role-relevant skills were detected.`] : []),
    ...(hasSections ? ["Your resume has recognisable ATS-friendly sections."] : []),
  ];
  return { atsScore, matchScore, foundSkills, missingSkills, wordCount, issues, strengths };
}

export async function POST(request: Request) {
  const form = await request.formData();
  const role = String(form.get("role") || "software engineer");
  const file = form.get("resume");
  if (!(file instanceof File)) {
    return NextResponse.json({ error: "Upload a PDF, DOCX or TXT resume." }, { status: 400 });
  }
  if (file.size > 10 * 1024 * 1024) {
    return NextResponse.json({ error: "Resume must be 10 MB or smaller." }, { status: 400 });
  }

  try {
    let text = "";
    const buffer = Buffer.from(await file.arrayBuffer());
    if (file.name.toLowerCase().endsWith(".pdf")) {
      const pdf = await import("pdf-parse");
      text = (await pdf.default(buffer)).text;
    } else if (file.name.toLowerCase().endsWith(".docx")) {
      const mammoth = await import("mammoth");
      text = (await mammoth.extractRawText({ buffer })).value;
    } else if (file.name.toLowerCase().endsWith(".txt")) {
      text = buffer.toString("utf8");
    } else {
      return NextResponse.json({ error: "Use PDF, DOCX or TXT." }, { status: 400 });
    }
    if (text.trim().length < 80) {
      return NextResponse.json({ error: "We could not extract enough text from this resume." }, { status: 422 });
    }
    return NextResponse.json({ analysis: analyzeResume(text, role), text: text.slice(0, 12000) });
  } catch {
    return NextResponse.json({ error: "The resume could not be parsed. Try a text-based PDF or DOCX." }, { status: 422 });
  }
}
