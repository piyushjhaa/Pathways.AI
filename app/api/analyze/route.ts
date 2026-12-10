import { NextResponse } from "next/server";
import JSZip from "jszip";
import { getDocument, GlobalWorkerOptions } from "pdfjs-dist/legacy/build/pdf.mjs";
import { join } from "path";
import { pathToFileURL } from "url";
import { getRoleSkills } from "@/lib/skills";
import WordExtractor from "word-extractor";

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

function decodeEntities(value: string) {
  return value
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'");
}

function textFromMarkup(value: string) {
  return decodeEntities(
    value
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<br\s*\/?>/gi, "\n")
      .replace(/<\/?(?:p|div|li|h[1-6]|tr|td|th)[^>]*>/gi, "\n")
      .replace(/<[^>]+>/g, " "),
  ).replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
}

function textFromRtf(value: string) {
  return value
    .replace(/\\par[d]?/gi, "\n")
    .replace(/\\'(?:[0-9a-f]{2})/gi, (escape) => String.fromCharCode(Number.parseInt(escape.slice(2), 16)))
    .replace(/\\u-?\d+\??/g, "")
    .replace(/\\[a-z]+-?\d* ?/gi, "")
    .replace(/[{}]/g, "")
    .replace(/\\[\\{}]/g, "")
    .replace(/\r\n?/g, "\n")
    .trim();
}

async function extractResumeText(file: File, buffer: Buffer) {
  const extension = file.name.toLowerCase().match(/\.[^.]+$/)?.[0];
  switch (extension) {
    case ".pdf": {
      GlobalWorkerOptions.workerSrc = pathToFileURL(
        join(process.cwd(), "node_modules", "pdfjs-dist", "legacy", "build", "pdf.worker.mjs"),
      ).href;
      const loadingTask = getDocument({ data: new Uint8Array(buffer), useWorkerFetch: false });
      const document = await loadingTask.promise;
      const pages = await Promise.all(
        Array.from({ length: document.numPages }, (_, index) => document.getPage(index + 1)),
      );
      const pageTexts = await Promise.all(
        pages.map(async (page) => {
          const content = await page.getTextContent();
          return content.items
            .map((item) => ("str" in item ? item.str : ""))
            .join(" ");
        }),
      );
      await loadingTask.destroy();
      return pageTexts.join("\n");
    }
    case ".docx":
      return (await import("mammoth")).extractRawText({ buffer }).then((result) => result.value);
    case ".doc": {
      const extractor = new WordExtractor();
      return (await extractor.extract(buffer)).getBody();
    }
    case ".rtf":
      return textFromRtf(buffer.toString("utf8"));
    case ".odt": {
      const zip = await JSZip.loadAsync(buffer);
      const content = await zip.file("content.xml")?.async("text");
      if (!content) throw new Error("ODT content was not found.");
      return textFromMarkup(content);
    }
    case ".html":
    case ".htm":
      return textFromMarkup(buffer.toString("utf8"));
    case ".txt":
    case ".md":
      return buffer.toString("utf8");
    default:
      throw new Error("Unsupported resume format.");
  }
}

export async function POST(request: Request) {
  const form = await request.formData();
  const role = String(form.get("role") || "").trim();
  const file = form.get("resume");
  if (!role) {
    return NextResponse.json({ error: "Choose a target role before uploading your resume." }, { status: 400 });
  }
  if (!(file instanceof File)) {
    return NextResponse.json({ error: "Upload a resume file." }, { status: 400 });
  }
  if (file.size > 10 * 1024 * 1024) {
    return NextResponse.json({ error: "Resume must be 10 MB or smaller." }, { status: 400 });
  }

  try {
    const buffer = Buffer.from(await file.arrayBuffer());
    const text = (await extractResumeText(file, buffer)).replace(/\s+/g, " ").trim();
    if (text.trim().length < 80) {
      return NextResponse.json(
        { error: "This file appears to be scanned or image-only. Upload a text-based PDF or DOCX resume." },
        { status: 422 },
      );
    }
    return NextResponse.json({ analysis: analyzeResume(text, role), text: text.slice(0, 12000) });
  } catch (error) {
    console.error("Resume parsing failed:", error);
    return NextResponse.json(
      { error: "We could not read this resume. Check that it is a valid PDF, DOC, DOCX, RTF, ODT, TXT, Markdown or HTML file." },
      { status: 422 },
    );
  }
}
