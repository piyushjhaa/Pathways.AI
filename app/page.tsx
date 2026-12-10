"use client";

import {
  ArrowLeft,
  ArrowRight,
  BriefcaseBusiness,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Circle,
  Clock3,
  CloudUpload,
  FileCheck2,
  FileText,
  Flag,
  Lightbulb,
  Menu,
  MessageSquareText,
  Play,
  Plus,
  Search,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  X,
  Zap,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { roleSectors, sectors } from "@/lib/skills";

type Screen =
  | "home"
  | "onboarding"
  | "upload"
  | "review"
  | "analysis"
  | "questions"
  | "interview"
  | "feedback"
  | "plan";

type AnalysisResult = {
  atsScore: number;
  matchScore: number;
  foundSkills: string[];
  missingSkills: string[];
  wordCount: number;
  issues: string[];
  strengths: string[];
};

type LiveJob = {
  id: number;
  title: string;
  company_name: string;
  candidate_required_location: string;
  publication_date: string;
  url: string;
};

const steps = [
  { id: "onboarding", label: "Target role" },
  { id: "upload", label: "Resume" },
  { id: "review", label: "Verify" },
  { id: "analysis", label: "Analysis" },
] as const;

const competencies = [
  { label: "React & frontend architecture", score: 92, tone: "strong" },
  { label: "TypeScript", score: 88, tone: "strong" },
  { label: "System design", score: 64, tone: "medium" },
  { label: "Technical leadership", score: 58, tone: "medium" },
  { label: "Performance optimisation", score: 45, tone: "weak" },
];

const questions = [
  {
    category: "Project deep dive",
    difficulty: "Medium",
    title: "Tell me about the architecture of your dashboard redesign.",
    detail:
      "This connects to the 42% performance improvement described in your resume.",
    duration: "4–6 min",
  },
  {
    category: "System design",
    difficulty: "Hard",
    title: "How would you design a scalable real-time analytics dashboard?",
    detail:
      "A role-based prediction grounded in common Senior Frontend Engineer expectations.",
    duration: "8–10 min",
  },
  {
    category: "Leadership",
    difficulty: "Medium",
    title: "Describe a time you influenced a team without formal authority.",
    detail:
      "Your resume shows mentoring and cross-functional collaboration, but the outcome is not explicit.",
    duration: "4–6 min",
  },
];

function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <div className="logo" aria-label="Pathways AI">
      <span className="logo-mark">
        <span />
        <span />
        <span />
      </span>
      {!compact && <span>Pathways <b>AI</b></span>}
    </div>
  );
}

function AppHeader({
  screen,
  setScreen,
}: {
  screen: Screen;
  setScreen: (screen: Screen) => void;
}) {
  const isApp = screen !== "home";
  const [open, setOpen] = useState(false);

  return (
    <header className={`app-header ${isApp ? "app-header--inner" : ""}`}>
      <button className="logo-button" onClick={() => setScreen("home")}>
        <Logo />
      </button>
      {isApp ? (
        <>
          <nav className="app-nav" aria-label="Main navigation">
            <button onClick={() => setScreen("analysis")} className={screen === "analysis" ? "active" : ""}>Dashboard</button>
            <button onClick={() => setScreen("questions")} className={screen === "questions" ? "active" : ""}>Practice</button>
            <button onClick={() => setScreen("plan")} className={screen === "plan" ? "active" : ""}>Plan</button>
          </nav>
          <div className="header-actions">
            <button className="icon-button" aria-label="Search"><Search size={19} /></button>
            <button className="avatar" aria-label="Open profile">JS</button>
          </div>
        </>
      ) : (
        <>
          <nav className={`landing-nav ${open ? "open" : ""}`} aria-label="Landing navigation">
            <a href="#product">Product</a>
            <a href="#how-it-works">How it works</a>
            <a href="#resources">Resources</a>
            <a href="#pricing">Pricing</a>
            <a className="text-button" href="/login">Sign in</a>
            <a className="button button--small" href="/login?mode=signup">Get started <ArrowRight size={16} /></a>
          </nav>
          <button className="menu-button" onClick={() => setOpen(!open)} aria-label="Toggle navigation">
            {open ? <X /> : <Menu />}
          </button>
        </>
      )}
    </header>
  );
}

function Stepper({ current }: { current: number }) {
  return (
    <div className="stepper" aria-label="Onboarding progress">
      {steps.map((step, index) => (
        <div className={`step ${index <= current ? "active" : ""}`} key={step.id}>
          <span className="step-dot">{index < current ? <Check size={14} /> : index + 1}</span>
          <span>{step.label}</span>
          {index < steps.length - 1 && <span className="step-line" />}
        </div>
      ))}
    </div>
  );
}

function Landing({ setScreen }: { setScreen: (screen: Screen) => void }) {
  return (
    <main>
      <section className="hero">
        <div className="hero-grid" />
        <div className="hero-copy">
          <div className="eyebrow"><Sparkles size={15} /> AI-powered interview preparation</div>
          <h1>Prepare for the interview <span>you actually need.</span></h1>
          <p>
            Pathways AI turns your resume, target role and company research into a
            practical plan built around your real experience.
          </p>
          <div className="hero-actions">
            <button className="button button--large" onClick={() => setScreen("onboarding")}>
              Analyse my resume <ArrowRight size={18} />
            </button>
            <button className="button button--ghost button--large" onClick={() => setScreen("onboarding")}>
              <Play size={18} fill="currentColor" /> Try demo — no sign-up
            </button>
          </div>
          <div className="hero-proof">
            <span><CheckCircle2 size={16} /> Resume grounded</span>
            <span><CheckCircle2 size={16} /> Source cited</span>
            <span><CheckCircle2 size={16} /> Private by design</span>
          </div>
        </div>
        <div className="hero-product">
          <div className="browser">
            <div className="browser-bar"><i /><i /><i /><span>pathways.ai/dashboard</span></div>
            <div className="dashboard-preview">
              <aside>
                <Logo compact />
                <span className="preview-nav active"><Target size={15} /> Overview</span>
                <span className="preview-nav"><FileText size={15} /> Resume</span>
                <span className="preview-nav"><MessageSquareText size={15} /> Practice</span>
              </aside>
              <div className="preview-main">
                <div className="preview-kicker">YOUR READINESS</div>
                <h3>Great progress, Jamie.</h3>
                <p>Your profile is ready for the next stage.</p>
                <div className="preview-score-row">
                  <div className="score-ring">
                    <strong>76</strong><span>/100</span>
                  </div>
                  <div>
                    <b>Interview ready</b>
                    <span>Up 12 points this week</span>
                    <div className="mini-chart">
                      {[28, 38, 34, 52, 48, 67, 76].map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}
                    </div>
                  </div>
                </div>
                <div className="preview-cards">
                  <div><span>Resume match</span><b>82%</b><em>Strong evidence</em></div>
                  <div><span>Questions practised</span><b>14</b><em>3 this week</em></div>
                  <div><span>Next milestone</span><b>System design</b><em>25 min</em></div>
                </div>
              </div>
            </div>
          </div>
          <div className="floating-note floating-note--top"><Sparkles size={16} /> 5 new questions matched to your resume</div>
          <div className="floating-note floating-note--bottom"><TrendingUp size={16} /> Readiness +12 points</div>
        </div>
      </section>

      <section className="trust-strip">
        <span>Built for ambitious candidates at</span>
        <b>Google</b><b>Microsoft</b><b>Amazon</b><b>Stripe</b><b>Meta</b>
      </section>

      <section className="landing-section" id="how-it-works">
        <div className="section-heading">
          <span className="section-label">ONE CLEAR PATH</span>
          <h2>From resume to interview-ready</h2>
          <p>Choose your role, see live opportunities, and get an ATS score with the exact skills your resume is missing.</p>
        </div>
        <div className="workflow-grid">
          {[
            { number: "01", title: "Choose your role", text: "Select the role you want, then see current hiring demand and required skills.", icon: Target },
            { number: "02", title: "Analyse your resume", text: "Upload PDF, DOCX or TXT. We extract your evidence and calculate an ATS-friendly score.", icon: FileCheck2 },
            { number: "03", title: "Close your skill gaps", text: "Get missing skills, measurable improvements and a personalised interview preparation plan.", icon: MessageSquareText },
          ].map(({ number, title, text, icon: Icon }) => (
            <article key={title}>
              <span className="workflow-number">{number}</span>
              <div className="workflow-icon"><Icon size={24} /></div>
              <h3>{title}</h3>
              <p>{text}</p>
              <button onClick={() => setScreen("onboarding")}>Learn more <ChevronRight size={16} /></button>
            </article>
          ))}
        </div>
      </section>

      <section className="landing-section feature-band" id="product">
        <div className="feature-copy">
          <span className="section-label">EVIDENCE OVER GUESSWORK</span>
          <h2>Know exactly where you stand—and what to do next.</h2>
          <p>Pathways AI separates verified facts from predictions, so every recommendation is clear, useful and trustworthy.</p>
          <ul>
            <li><CheckCircle2 /> Explainable scores with contributing factors</li>
            <li><CheckCircle2 /> Resume evidence linked to every gap</li>
            <li><CheckCircle2 /> Company insights with sources and freshness</li>
            <li><CheckCircle2 /> A daily plan prioritised by interview impact</li>
          </ul>
          <button className="button" onClick={() => setScreen("analysis")}>Explore your readiness <ArrowRight size={18} /></button>
        </div>
        <div className="feature-report">
          <div className="report-top">
            <div><span>ROLE MATCH</span><h3>Senior Frontend Engineer</h3></div>
            <span className="status-chip">Strong match</span>
          </div>
          <div className="report-score">
            <div className="ring ring--82"><strong>82</strong><span>OUT OF 100</span></div>
            <div>
              <p><b>What’s working</b></p>
              <span><Check /> Strong React and TypeScript evidence</span>
              <span><Check /> Clear leadership impact</span>
              <span><Check /> Relevant product experience</span>
            </div>
          </div>
          <div className="report-gap">
            <div className="gap-icon"><Flag size={18} /></div>
            <div><b>Highest-impact gap</b><p>Add evidence for system design and performance optimisation.</p></div>
            <button>View <ChevronRight size={15} /></button>
          </div>
        </div>
      </section>

      <section className="landing-section resources-section" id="resources">
        <div className="section-heading">
          <span className="section-label">CAREER RESOURCES</span>
          <h2>Prepare with practical guidance</h2>
          <p>Short, actionable resources to help you improve your resume, tell stronger stories and approach interviews with confidence.</p>
        </div>
        <div className="resource-grid">
          {[
            { icon: FileText, type: "Resume guide", title: "Write an ATS-friendly resume", text: "Structure your experience, use evidence and avoid common formatting mistakes.", time: "6 min read" },
            { icon: MessageSquareText, type: "Interview guide", title: "Answer behavioural questions", text: "Use a clear story framework without memorising a generic answer.", time: "8 min read" },
            { icon: BriefcaseBusiness, type: "Career guide", title: "Turn skills into evidence", text: "Connect your projects and responsibilities to the role you want.", time: "5 min read" },
          ].map(({ icon: Icon, type, title, text, time }) => (
            <article className="resource-card" key={title}>
              <div className="resource-icon"><Icon size={22} /></div>
              <span>{type}</span>
              <h3>{title}</h3>
              <p>{text}</p>
              <div><small>{time}</small><button onClick={() => setScreen("onboarding")}>Read guide <ArrowRight size={15} /></button></div>
            </article>
          ))}
        </div>
      </section>

      <section className="landing-section pricing-section" id="pricing">
        <div className="section-heading">
          <span className="section-label">SIMPLE PRICING</span>
          <h2>Start free. Upgrade when you are ready.</h2>
          <p>Every plan focuses on practical preparation, transparent feedback and complete control of your data.</p>
        </div>
        <div className="pricing-grid">
          <article className="pricing-card">
            <span className="plan-name">Free</span>
            <h3>$0 <small>/ forever</small></h3>
            <p>Explore the core resume and interview workflow.</p>
            <ul>
              <li><CheckCircle2 /> One target role</li>
              <li><CheckCircle2 /> One resume analysis</li>
              <li><CheckCircle2 /> ATS and skill-gap report</li>
              <li><CheckCircle2 /> Limited practice questions</li>
            </ul>
            <button className="button button--outline button--wide" onClick={() => setScreen("onboarding")}>Start free</button>
          </article>
          <article className="pricing-card pricing-card--featured">
            <span className="popular-chip">MOST POPULAR</span>
            <span className="plan-name">Pro</span>
            <h3>$12 <small>/ month</small></h3>
            <p>Build a complete, personalised preparation plan.</p>
            <ul>
              <li><CheckCircle2 /> Unlimited resume analyses</li>
              <li><CheckCircle2 /> Multiple roles and companies</li>
              <li><CheckCircle2 /> Full question library</li>
              <li><CheckCircle2 /> Mock interviews and feedback</li>
              <li><CheckCircle2 /> Progress and resume history</li>
            </ul>
            <button className="button button--wide" onClick={() => setScreen("onboarding")}>Try Pro free for 7 days</button>
          </article>
          <article className="pricing-card">
            <span className="plan-name">Teams</span>
            <h3>Custom</h3>
            <p>Privacy-safe preparation for cohorts and organisations.</p>
            <ul>
              <li><CheckCircle2 /> Seat management</li>
              <li><CheckCircle2 /> Cohort progress dashboards</li>
              <li><CheckCircle2 /> Custom competency libraries</li>
              <li><CheckCircle2 /> Organisation controls</li>
            </ul>
            <button className="button button--outline button--wide" onClick={() => setScreen("onboarding")}>Contact sales</button>
          </article>
        </div>
        <p className="pricing-note">No credit card required for the free plan. Cancel Pro at any time.</p>
      </section>

      <section className="cta-section">
        <div><Sparkles size={20} /> Start with a 3-minute resume analysis</div>
        <h2>Walk into your next interview<br />with a clearer plan.</h2>
        <button className="button button--white button--large" onClick={() => setScreen("onboarding")}>Get my free readiness report <ArrowRight size={18} /></button>
      </section>
      <footer className="site-footer">
        <div><Logo /><p>Personalised interview preparation built around your real experience.</p></div>
        <div><b>Product</b><a href="#product">Overview</a><a href="#how-it-works">How it works</a><a href="#pricing">Pricing</a></div>
        <div><b>Resources</b><a href="#resources">Career guides</a><a href="#resources">Resume tips</a><a href="#resources">Interview practice</a></div>
        <div><b>Privacy</b><a href="/login">Account access</a><span>Data controls</span><span>Security</span></div>
      </footer>
    </main>
  );
}

function Onboarding({
  setScreen,
  role,
  setRole,
}: {
  setScreen: (screen: Screen) => void;
  role: string;
  setRole: (role: string) => void;
}) {
  const [level, setLevel] = useState("");
  const [company, setCompany] = useState("");
  const [sector, setSector] = useState("");
  const [jobs, setJobs] = useState<LiveJob[]>([]);
  const [jobsLoading, setJobsLoading] = useState(false);
  const roleOptions = sector
    ? roleSectors[sector as keyof typeof roleSectors]
    : Object.values(roleSectors).flat();
  useEffect(() => {
    if (!role.trim()) {
      setJobs([]);
      setJobsLoading(false);
      return;
    }
    const controller = new AbortController();
    const timeout = window.setTimeout(() => {
      setJobsLoading(true);
      fetch(`/api/jobs?role=${encodeURIComponent(role)}`, { signal: controller.signal })
        .then((response) => response.json())
        .then((data: { jobs?: LiveJob[] }) => setJobs(data.jobs || []))
        .catch(() => undefined)
        .finally(() => setJobsLoading(false));
    }, 400);
    return () => {
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, [role]);
  return (
    <main className="flow-page">
      <div className="flow-shell">
        <Stepper current={0} />
        <section className="flow-card onboarding-card">
          <div className="flow-copy">
            <span className="section-label">STEP 1 OF 4</span>
            <h1>What are you preparing for?</h1>
            <p>We’ll use this to tailor your resume analysis and interview practice.</p>
            <label>
              Career sector
              <div className="select-wrap">
                <select value={sector} onChange={(e) => {
                  setSector(e.target.value);
                  setRole("");
                }}>
                  <option value="">All sectors</option>
                  {sectors.map((option) => <option key={option}>{option}</option>)}
                </select>
                <ChevronDown size={17} />
              </div>
            </label>
            <label>
              Target role
              <div className="input-with-icon"><BriefcaseBusiness size={18} /><input list="role-options" placeholder="Enter your target role" value={role} onChange={(e) => setRole(e.target.value)} required /></div>
              <datalist id="role-options">
                {roleOptions.map((option) => <option key={option}>{option}</option>)}
              </datalist>
              <small>Live roles and skill requirements update as you choose.</small>
            </label>
            <div className="field-row">
              <label>
                Experience level
                <div className="select-wrap"><select value={level} onChange={(e) => setLevel(e.target.value)}><option value="" disabled>Select experience level</option><option>Intern</option><option>Entry level</option><option>Mid-level</option><option>Senior</option><option>Lead</option><option>Manager</option><option>Executive</option></select><ChevronDown size={17} /></div>
              </label>
              <label>
                Target company <span>Optional</span>
                <div className="input-with-icon"><Search size={18} /><input placeholder="Enter a company" value={company} onChange={(e) => setCompany(e.target.value)} /></div>
              </label>
            </div>
            <label>
              Interview date <span>Optional</span>
              <div className="input-with-icon"><Clock3 size={18} /><input type="date" /></div>
            </label>
            <div className="live-role-preview">
              <div><span className="live-dot" /> Live hiring demand</div>
              {jobsLoading ? <p>Fetching current roles…</p> : jobs.length > 0 ? <p><b>{jobs.length} roles found</b> · {jobs[0]?.company_name} is currently hiring for {jobs[0]?.title}</p> : <p>Start typing a role to see current opportunities.</p>}
            </div>
            <button className="button button--wide" onClick={() => setScreen("upload")} disabled={!role.trim()}>Continue with this role <ArrowRight size={18} /></button>
            <p className="privacy-line"><ShieldCheck size={15} /> Your information stays private and can be deleted anytime.</p>
          </div>
          <aside className="onboarding-aside">
            <div className="aside-visual">
              <div className="orbit orbit-one" /><div className="orbit orbit-two" />
              <div className="target-core"><Target size={34} /></div>
              <span className="float-chip chip-one"><BriefcaseBusiness size={15} /> Role</span>
              <span className="float-chip chip-two"><Zap size={15} /> Level</span>
              <span className="float-chip chip-three"><Sparkles size={15} /> Company</span>
            </div>
            <h3>A plan built around your goal</h3>
            <p>Role context helps us identify the skills, evidence and interview topics that matter most.</p>
          </aside>
        </section>
      </div>
    </main>
  );
}

function Upload({
  setScreen,
  role,
  setAnalysis,
  setResumeText,
}: {
  setScreen: (screen: Screen) => void;
  role: string;
  setAnalysis: (analysis: AnalysisResult | null) => void;
  setResumeText: (text: string) => void;
}) {
  const [file, setFile] = useState<File | null>(null);
  const [dragging, setDragging] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [consent, setConsent] = useState(false);

  function selectFile(selectedFile: File | null) {
    setError("");
    setAnalysis(null);
    setResumeText("");
    if (!selectedFile) {
      setFile(null);
      return;
    }
    const extension = selectedFile.name.toLowerCase().match(/\.[^.]+$/)?.[0];
    const supportedExtensions = [".pdf", ".doc", ".docx", ".txt", ".rtf", ".odt", ".md", ".html", ".htm"];
    if (!extension || !supportedExtensions.includes(extension)) {
      setFile(null);
      setError("Choose a PDF, DOC, DOCX, TXT, RTF, ODT, Markdown or HTML resume.");
      return;
    }
    setFile(selectedFile);
  }

  async function analyzeResume() {
    if (!file) return;
    setLoading(true);
    setError("");
    const form = new FormData();
    form.set("role", role);
    form.set("resume", file);
    try {
      const response = await fetch("/api/analyze", { method: "POST", body: form });
      const result = (await response.json()) as { analysis?: AnalysisResult; text?: string; error?: string };
      if (!response.ok || !result.analysis) throw new Error(result.error || "Unable to analyse resume.");
      setAnalysis(result.analysis);
      setResumeText(result.text || "");
      setScreen("review");
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Unable to analyse resume.");
    } finally {
      setLoading(false);
    }
  }
  return (
    <main className="flow-page">
      <div className="flow-shell">
        <Stepper current={1} />
        <section className="flow-card upload-card">
          <div className="flow-copy">
            <span className="section-label">STEP 2 OF 4</span>
            <h1>Upload your resume</h1>
            <p>We’ll extract your experience, skills and achievements so you can verify them before analysis.</p>
            <div
              className={`drop-zone ${dragging ? "dragging" : ""}`}
              onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
              onDragLeave={() => setDragging(false)}
              onDrop={(e) => { e.preventDefault(); setDragging(false); selectFile(e.dataTransfer.files[0] || null); }}
            >
              <div className="upload-icon"><CloudUpload size={30} /></div>
              <h3>{file ? "Resume ready to review" : "Drop your resume here"}</h3>
              {file ? (
                <div className="file-pill"><FileText size={18} /><span>{file.name}</span><b><Check size={14} /> Ready</b><button onClick={() => setFile(null)} aria-label="Remove file"><X size={16} /></button></div>
              ) : (
                <>
                  <p>or choose a file from your device</p>
                  <label className="button button--outline">Choose file<input type="file" accept=".pdf,.doc,.docx,.txt,.rtf,.odt,.md,.html,.htm" onChange={(e) => selectFile(e.target.files?.[0] || null)} /></label>
                </>
              )}
              <small>PDF, DOC, DOCX, TXT, RTF, ODT, Markdown or HTML · Maximum 10 MB</small>
            </div>
            <div className="consent-row">
              <input type="checkbox" id="consent" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
              <label htmlFor="consent">I consent to Pathways AI processing my resume for interview preparation.</label>
            </div>
            {error && <div className="auth-error" role="alert">{error}</div>}
            <div className="flow-actions">
              <button className="button button--ghost" onClick={() => setScreen("onboarding")}><ArrowLeft size={18} /> Back</button>
              <button className="button" onClick={analyzeResume} disabled={!file || !consent || loading}>{loading ? "Analysing resume…" : "Analyse and review profile"} <ArrowRight size={18} /></button>
            </div>
          </div>
          <aside className="trust-panel">
            <div className="trust-panel-icon"><ShieldCheck size={28} /></div>
            <h3>Your data stays yours</h3>
            <p>We never train on your resume without separate consent.</p>
            <ul>
              <li><Check /> Encrypted in transit and at rest</li>
              <li><Check /> Private by default</li>
              <li><Check /> Delete your data anytime</li>
            </ul>
          </aside>
        </section>
      </div>
    </main>
  );
}

function getResumeProfile(text: string) {
  const lines = text.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
  const email = text.match(/\b[\w.+-]+@[\w.-]+\.[a-z]{2,}\b/i)?.[0] || "Not detected";
  const phone = text.match(/\b(?:\+?\d[\d\s().-]{7,}\d)\b/)?.[0] || "Not detected";
  const name = lines.find((line) =>
    /^[A-Za-z][A-Za-z .'’-]{2,60}$/.test(line) &&
    !/(resume|curriculum vitae|summary|experience|education|skills|contact)/i.test(line),
  ) || "Name not detected";
  return { name, email, phone, lines };
}

function Review({
  setScreen,
  role,
  resumeText,
}: {
  setScreen: (screen: Screen) => void;
  role: string;
  resumeText: string;
}) {
  const [editing, setEditing] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState(false);
  const profile = getResumeProfile(resumeText);
  const preview = resumeText.slice(0, 5000);
  const sections = [
    { title: "Extracted resume text", content: preview || "No resume text was extracted.", status: "Extracted" },
    { title: "Target role", content: role, status: "Selected" },
  ];
  return (
    <main className="flow-page">
      <div className="flow-shell flow-shell--wide">
        <Stepper current={2} />
        <section className="review-header">
          <div><span className="section-label">STEP 3 OF 4</span><h1>Confirm your profile</h1><p>Check that we captured your experience correctly before we analyse it.</p></div>
          <div className="completion-badge"><CheckCircle2 /> {profile.lines.length} lines extracted</div>
        </section>
        <div className="review-layout">
          <aside className="profile-card">
            <div className="profile-avatar">{profile.name.split(/\s+/).map((part) => part[0]).join("").slice(0, 2).toUpperCase() || "CV"}</div>
            <h3>{profile.name}</h3>
            <p>{role}</p>
            <div className="profile-meta"><span>{profile.phone}</span><span>{profile.email}</span></div>
            <div className="profile-completeness"><span><b>Resume extracted</b><strong>{resumeText.length} characters</strong></span><div><i style={{ width: "100%" }} /></div></div>
            <div className="profile-tip"><Lightbulb size={18} /><p><b>Quick tip</b>Check dates and metrics carefully. Accurate information leads to better guidance.</p></div>
          </aside>
          <section className="profile-sections">
            {sections.map((section, i) => (
              <article className="profile-section" key={section.title}>
                <div className="profile-section-title"><span>{i + 1}</span><h3>{section.title}</h3><b><Check size={13} /> {section.status}</b></div>
                {editing === section.title ? (
                  <textarea defaultValue={section.content} autoFocus />
                ) : <p>{section.content}</p>}
                <button onClick={() => setEditing(editing === section.title ? null : section.title)}>{editing === section.title ? "Save changes" : "Edit"}</button>
              </article>
            ))}
          </section>
        </div>
        <div className="review-footer">
          <label><input type="checkbox" checked={confirmed} onChange={(e) => setConfirmed(e.target.checked)} /> I confirm these details are accurate and complete.</label>
          <div><button className="button button--ghost" onClick={() => setScreen("upload")}><ArrowLeft size={18} /> Back</button><button className="button" disabled={!confirmed} onClick={() => setScreen("analysis")}>Analyse my readiness <ArrowRight size={18} /></button></div>
        </div>
      </div>
    </main>
  );
}

function ScoreRing({ score, label }: { score: number; label: string }) {
  return (
    <div className="large-score-ring" style={{ "--score": `${score * 3.6}deg` } as React.CSSProperties}>
      <div><strong>{score}</strong><span>/100</span></div>
      <p>{label}</p>
    </div>
  );
}

function AppShell({
  screen,
  setScreen,
  children,
}: {
  screen: Screen;
  setScreen: (screen: Screen) => void;
  children: React.ReactNode;
}) {
  return (
    <div className="app-layout">
      <AppHeader screen={screen} setScreen={setScreen} />
      <div className="app-main">{children}</div>
    </div>
  );
}

function Analysis({
  setScreen,
  role,
  analysis,
}: {
  setScreen: (screen: Screen) => void;
  role: string;
  analysis: AnalysisResult | null;
}) {
  const [tab, setTab] = useState("Overview");
  const roleCompetencies = analysis
    ? [
        ...analysis.foundSkills.slice(0, 5).map((skill, index) => ({
          label: skill,
          score: Math.max(72, 92 - index * 5),
          tone: "strong",
        })),
        ...analysis.missingSkills.slice(0, Math.max(0, 5 - analysis.foundSkills.length)).map((skill) => ({
          label: skill,
          score: 35,
          tone: "weak",
        })),
      ]
    : competencies;
  const firstGap = analysis?.missingSkills[0] || "role-specific evidence";
  const insight = analysis
    ? analysis.strengths[0] || `${analysis.foundSkills.length} role-relevant skills were detected in your resume.`
    : "Upload a resume to receive insights from your own experience.";
  if (!analysis) {
    return (
      <AppShell screen="analysis" setScreen={setScreen}>
        <div className="page-container">
          <section className="panel tab-panel">
            <div className="panel-heading"><div><h2>Upload your resume first</h2><p>Analysis is generated only from the resume you upload.</p></div></div>
            <button className="button" onClick={() => setScreen("onboarding")}>Start resume analysis <ArrowRight size={17} /></button>
          </section>
        </div>
      </AppShell>
    );
  }
  return (
    <AppShell screen="analysis" setScreen={setScreen}>
      <div className="page-container">
        <div className="page-heading">
          <div><span className="overline">YOUR READINESS REPORT</span><h1>Your resume analysis</h1><p>Here’s where you stand for <b>{role}</b>.</p></div>
          <button className="button button--outline"><FileText size={17} /> Export report</button>
        </div>
        <div className="tabs">
          {["Overview", "Resume gaps", "Keywords", "Company insights"].map((item) => <button key={item} className={tab === item ? "active" : ""} onClick={() => setTab(item)}>{item}{item === "Resume gaps" && <span>{analysis?.missingSkills.length || 4}</span>}</button>)}
        </div>
        {tab === "Overview" ? (
          <>
            <div className="score-grid">
              <article className="score-card primary-score"><div><span>ATS COMPATIBILITY</span><h2>{analysis.atsScore >= 75 ? "Strong ATS foundation." : "Your resume has room to improve."}</h2><p>This estimate evaluates structure, relevant keywords and measurable evidence.</p></div><ScoreRing score={analysis.atsScore} label="ATS score" /></article>
              <article className="score-card"><span>ROLE MATCH</span><div className="score-card-value"><strong>{analysis.matchScore}</strong><small>/100</small><span className="trend"><TrendingUp size={14} /> Live</span></div><div className="progress"><i style={{ width: `${analysis.matchScore}%` }} /></div><p>{analysis.foundSkills.length} relevant skills detected.</p></article>
              <article className="score-card"><span>MISSING SKILLS</span><div className="score-card-value"><strong>{analysis.missingSkills.length}</strong><small>priority gaps</small></div><div className="progress progress--weak"><i style={{ width: `${Math.min(100, analysis.missingSkills.length * 20)}%` }} /></div><p>{analysis.missingSkills.slice(0, 3).join(", ") || "No major role skill gaps detected."}</p></article>
            </div>
            <div className="analysis-grid">
              <section className="panel">
                <div className="panel-heading"><div><h2>Role competency map</h2><p>How your evidence compares to role expectations</p></div><button>View all <ChevronRight size={15} /></button></div>
                <div className="competency-list">
                  {roleCompetencies.map((item) => <div className="competency" key={item.label}><div><span>{item.label}</span><strong>{item.score}%</strong></div><div className={`progress progress--${item.tone}`}><i style={{ width: `${item.score}%` }} /></div></div>)}
                </div>
              </section>
              <section className="panel priority-panel">
                <div className="panel-heading"><div><h2>Highest-impact next steps</h2><p>Prioritised by interview impact</p></div><span className="priority-count">3 tasks</span></div>
                <div className="task-card"><span className="task-number">1</span><div><span className="task-type">EVIDENCE GAP</span><h3>Add evidence for {firstGap}</h3><p>Prepare a concise example that shows your experience with this skill.</p><div><Clock3 size={14} /> 25 min <b>High impact</b></div></div></div>
                <div className="task-card"><span className="task-number">2</span><div><span className="task-type">PRACTICE</span><h3>Practise {firstGap} interview questions</h3><p>Build confidence explaining your decisions, constraints and outcomes.</p><div><Clock3 size={14} /> 20 min <b>High impact</b></div></div></div>
                <button className="button button--wide" onClick={() => setScreen("plan")}>View full preparation plan <ArrowRight size={17} /></button>
              </section>
            </div>
            <section className="insight-banner">
              <div className="insight-icon"><Sparkles size={24} /></div>
              <div><span>PERSONALISED INSIGHT</span><h3>Your resume analysis is ready.</h3><p>{insight}</p></div>
              <button onClick={() => setScreen("questions")}>Practise your resume <ArrowRight size={16} /></button>
            </section>
          </>
        ) : tab === "Resume gaps" ? (
          <section className="panel tab-panel">
            <div className="panel-heading"><div><h2>Resume gaps and opportunities</h2><p>Recommendations are tied to your target role and resume evidence.</p></div></div>
            {(analysis ? analysis.missingSkills.slice(0, 4).map((skill) => ["Missing", skill, `No clear evidence for ${skill} was detected in your resume.`, `Add this skill only if you can support it with real experience.`]) : [
              ["Weak evidence", "System design", "Your resume mentions architecture but does not explain scope, constraints or trade-offs.", "Add a 2–3 sentence example using a confirmed project."],
              ["Missing", "Performance optimisation", "No specific method or measurable outcome is described for performance work.", "Describe the bottleneck, approach and measured result."],
              ["Requires confirmation", "Education details", "The institution and graduation year could not be extracted reliably.", "Confirm or edit this section in your resume profile."],
              ["Potentially transferable", "Technical leadership", "Mentoring is mentioned, but its impact is not explicit.", "Add outcomes from mentoring or cross-functional leadership."],
            ]).map(([type, title, description, action]) => (
              <article className="gap-row" key={title}><div className={`gap-type gap-type--${type.toLowerCase().replace(" ", "-")}`}>{type}</div><div><h3>{title}</h3><p>{description}</p><b>Recommended: {action}</b></div><button>Review <ChevronRight size={15} /></button></article>
            ))}
          </section>
        ) : tab === "Keywords" ? (
          <section className="panel tab-panel">
            <div className="panel-heading"><div><h2>Keyword analysis</h2><p>Add terms only where you can truthfully support them with evidence.</p></div></div>
            <div className="keyword-grid">
              {[
                ["Matched skills", analysis?.foundSkills || ["React", "TypeScript", "Accessibility", "GraphQL"]],
                ["Missing skills", analysis?.missingSkills || ["System design", "Performance optimisation", "Leadership"]],
                ["Resume checks", analysis?.issues || ["Add stronger outcome metrics", "Clarify education details"]],
              ].map(([title, items]) => <div key={title as string}><h3>{title as string}</h3>{(items as string[]).map((item) => <span className={`keyword ${title === "Matched skills" ? "matched" : ""}`} key={item}>{title === "Matched skills" ? <Check size={13} /> : <Plus size={13} />}{item}</span>)}</div>)}
            </div>
          </section>
        ) : (
          <section className="panel tab-panel">
            <div className="panel-heading"><div><h2>Company insights</h2><p>Evidence labels, source dates and confidence are shown for every insight.</p></div></div>
            <article className="source-card"><div><span className="source-label verified"><CheckCircle2 /> Verified company information</span><h3>Stripe values customer obsession and thoughtful craftsmanship.</h3><p>Official company values emphasise user outcomes, technical quality and collaborative ownership.</p></div><aside><span>Source</span><b>Stripe Careers</b><small>Updated 8 Sep 2025</small><button>Open source <ArrowRight size={14} /></button></aside></article>
            <article className="source-card"><div><span className="source-label prediction"><Sparkles /> Role-based prediction</span><h3>Expect a deep discussion of architecture and trade-offs.</h3><p>Based on common expectations for senior frontend engineering roles; not a confirmed Stripe interview question.</p></div><aside><span>Confidence</span><b>Medium</b><small>Limited public evidence</small><button>View evidence <ArrowRight size={14} /></button></aside></article>
          </section>
        )}
      </div>
    </AppShell>
  );
}

function Questions({
  setScreen,
  role,
  analysis,
}: {
  setScreen: (screen: Screen) => void;
  role: string;
  analysis: AnalysisResult | null;
}) {
  const [selected, setSelected] = useState(0);
  const [saved, setSaved] = useState<number[]>([]);
  const primarySkill = analysis?.foundSkills[0] || "your core experience";
  const gapSkill = analysis?.missingSkills[0] || "role-specific skills";
  const resumeQuestions = [
    {
      category: "Resume deep dive",
      difficulty: "Medium",
      title: `Tell me about an achievement that demonstrates your ${primarySkill} experience.`,
      detail: `Use a real example from your resume and explain your contribution, decisions and outcome.`,
      duration: "4–6 min",
    },
    {
      category: "Technical",
      difficulty: "Medium",
      title: `How would you apply ${primarySkill} in a ${role} role?`,
      detail: `Explain the approach you would use and connect it to evidence in your resume.`,
      duration: "6–8 min",
    },
    {
      category: "Skill gap",
      difficulty: "Hard",
      title: `How would you strengthen your experience with ${gapSkill}?`,
      detail: `Discuss a practical learning or project plan without overstating your current experience.`,
      duration: "4–6 min",
    },
  ];
  const displayedQuestions = analysis ? resumeQuestions : questions;
  return (
    <AppShell screen="questions" setScreen={setScreen}>
      <div className="page-container">
        <div className="page-heading">
          <div><span className="overline">PERSONALISED PRACTICE</span><h1>Interview questions</h1><p>Questions grounded in your uploaded resume and target role: <b>{role}</b>.</p></div>
          <button className="button" onClick={() => setScreen("interview")}><Play size={17} fill="currentColor" /> Start mock interview</button>
        </div>
        <div className="filter-row">
          <button className="filter-active">All questions <span>12</span></button>
          <button>Resume deep dive</button><button>Technical</button><button>Leadership</button><button>Company & culture</button>
          <button className="filter-select">Difficulty: Any <ChevronDown size={15} /></button>
        </div>
        <div className="question-layout">
          <div className="question-list">
            {displayedQuestions.map((question, i) => (
              <article key={question.title} className={`question-card ${selected === i ? "selected" : ""}`} onClick={() => setSelected(i)}>
                <div className="question-card-top"><span>{question.category}</span><b className={`difficulty difficulty--${question.difficulty.toLowerCase()}`}>{question.difficulty}</b></div>
                <h3>{question.title}</h3>
                <p>{question.detail}</p>
                <div><span><Clock3 size={14} /> {question.duration}</span><button onClick={(e) => { e.stopPropagation(); setSaved(saved.includes(i) ? saved.filter((x) => x !== i) : [...saved, i]); }}>{saved.includes(i) ? "Saved" : "Save"}</button></div>
              </article>
            ))}
          </div>
          <aside className="question-detail">
            <div className="question-detail-top"><span>QUESTION 1 OF 12</span><button onClick={() => setSaved(saved.includes(selected) ? saved.filter((x) => x !== selected) : [...saved, selected])}>{saved.includes(selected) ? "Saved" : "Save question"}</button></div>
            <span className="category-pill">{displayedQuestions[selected].category}</span>
            <h2>{displayedQuestions[selected].title}</h2>
            <div className="why-box"><Sparkles size={18} /><div><b>Why this matters</b><p>{displayedQuestions[selected].detail}</p></div></div>
            <h3>Suggested answer structure</h3>
            <ol>
              <li><b>Context</b><span>Set the scene with a real example from your resume.</span></li>
              <li><b>Your role</b><span>Clarify ownership and team contribution.</span></li>
              <li><b>Key decisions</b><span>Explain your approach and trade-offs.</span></li>
              <li><b>Measured outcome</b><span>Use a verified result from your resume.</span></li>
            </ol>
            <div className="evidence-note"><ShieldCheck size={17} /><p><b>Evidence used</b><br />Your uploaded resume · {role}</p></div>
            <button className="button button--wide" onClick={() => setScreen("interview")}>Practise this question <ArrowRight size={17} /></button>
          </aside>
        </div>
      </div>
    </AppShell>
  );
}

function Interview({
  setScreen,
  role,
  analysis,
}: {
  setScreen: (screen: Screen) => void;
  role: string;
  analysis: AnalysisResult | null;
}) {
  const [answer, setAnswer] = useState("");
  const [recording, setRecording] = useState(false);
  const primarySkill = analysis?.foundSkills[0] || "your core experience";
  return (
    <AppShell screen="interview" setScreen={setScreen}>
      <div className="interview-page">
        <div className="interview-topbar">
          <div><span className="live-dot" /> PRACTICE MODE</div>
          <div className="interview-progress"><span>Question 2 of 5</span><i><b style={{ width: "40%" }} /></i></div>
          <button onClick={() => setScreen("questions")}>End session</button>
        </div>
        <div className="interview-content">
          <section className="interview-question">
            <span className="category-pill">PROJECT DEEP DIVE · MEDIUM</span>
            <h1>Tell me about a real achievement involving {primarySkill}.</h1>
            <p>Use evidence from your resume and explain your decisions, contribution and impact.</p>
            <div className="interview-evidence"><Sparkles size={18} /><div><b>Resume evidence</b><p>{role} · {analysis?.foundSkills.slice(0, 3).join(", ") || "Upload a resume to personalise this question"}</p></div></div>
          </section>
          <section className="answer-area">
            <div className="answer-label"><label htmlFor="answer">YOUR ANSWER</label><span>{answer.length} characters</span></div>
            <textarea id="answer" placeholder="Start typing your answer..." value={answer} onChange={(e) => setAnswer(e.target.value)} />
            <div className="answer-tools">
              <button className={recording ? "recording" : ""} onClick={() => setRecording(!recording)}><span /> {recording ? "Recording…" : "Record answer"}</button>
              <span>Voice transcription is optional</span>
            </div>
            <div className="answer-footer">
              <button className="button button--ghost"><Lightbulb size={17} /> Show structure</button>
              <button className="button" disabled={!answer.trim()} onClick={() => setScreen("feedback")}>Submit answer <ArrowRight size={17} /></button>
            </div>
          </section>
        </div>
      </div>
    </AppShell>
  );
}

function Feedback({
  setScreen,
  role,
  analysis,
}: {
  setScreen: (screen: Screen) => void;
  role: string;
  analysis: AnalysisResult | null;
}) {
  const dimensions = [
    ["Relevance", 92], ["Structure", 88], ["Specificity", 78], ["Evidence", 84], ["Communication", 90],
  ];
  return (
    <AppShell screen="feedback" setScreen={setScreen}>
      <div className="page-container feedback-page">
        <div className="feedback-heading">
          <div><span className="overline">ANSWER FEEDBACK</span><h1>Your answer feedback</h1><p>Review this feedback for your {role} practice answer.</p></div>
          <div className="feedback-score"><strong>86</strong><span>OUT OF 100</span></div>
        </div>
        <div className="feedback-layout">
          <section className="panel dimension-panel">
            <div className="panel-heading"><div><h2>Performance breakdown</h2><p>Based on the answer you submitted for this practice question.</p></div></div>
            {dimensions.map(([label, score]) => <div className="dimension" key={label as string}><div><span>{label as string}</span><strong>{score as number}%</strong></div><div className="progress"><i style={{ width: `${score}%` }} /></div></div>)}
            <div className="feedback-callout"><TrendingUp size={18} /><p><b>Biggest opportunity</b><br />Add more detail about trade-offs and why alternatives were not chosen.</p></div>
          </section>
          <section className="feedback-detail">
            <article><div className="feedback-icon success"><CheckCircle2 /></div><div><h2>What worked well</h2><ul><li>Clear use of your own experience</li><li>Relevant connection to {analysis?.foundSkills[0] || role}</li><li>Structured explanation of your contribution</li></ul></div></article>
            <article><div className="feedback-icon warning"><Flag /></div><div><h2>What to strengthen</h2><ul><li>Explain the constraint that led to your approach</li><li>Compare at least one alternative</li><li>Clarify your role versus the team’s contribution</li></ul></div></article>
            <article className="suggested-answer"><div className="feedback-icon"><Sparkles /></div><div><h2>Stronger structure</h2><p>Use context, your role, the decisions you made and a measurable outcome from your resume.</p><small>Use only facts you can verify from your own experience.</small></div></article>
            <div className="feedback-actions"><button className="button button--outline" onClick={() => setScreen("interview")}><ArrowLeft size={17} /> Retry answer</button><button className="button" onClick={() => setScreen("plan")}>Continue preparation <ArrowRight size={17} /></button></div>
          </section>
        </div>
      </div>
    </AppShell>
  );
}

function Plan({
  setScreen,
  role,
  analysis,
}: {
  setScreen: (screen: Screen) => void;
  role: string;
  analysis: AnalysisResult | null;
}) {
  const [done, setDone] = useState<number[]>([0]);
  const firstGap = analysis?.missingSkills[0] || "role-specific evidence";
  const tasks = [
    [`Add evidence for ${firstGap}`, "Resume", "25 min", "High impact"],
    [`Practise ${firstGap} interview questions`, "Interview", "20 min", "High impact"],
    [`Research ${role} expectations`, "Research", "15 min", "Medium impact"],
    ["Prepare a verified achievement story", "Interview", "20 min", "Medium impact"],
  ];
  return (
    <AppShell screen="plan" setScreen={setScreen}>
      <div className="page-container plan-page">
        <div className="page-heading">
          <div><span className="overline">YOUR PREPARATION PLAN</span><h1>Prepare for {role}</h1><p>4 focused sessions · About 1 hour 20 minutes remaining</p></div>
          <button className="button button--outline">Adjust plan</button>
        </div>
        <div className="plan-summary">
          <div><span>WEEKLY PROGRESS</span><strong>3 of 5</strong><p>tasks complete</p><div className="progress"><i style={{ width: "60%" }} /></div></div>
          <div><span>PREPARATION STREAK</span><strong>4 days <Zap size={23} /></strong><p>Keep it going</p></div>
          <div><span>READINESS TREND</span><strong>+12 <TrendingUp size={23} /></strong><p>points this week</p></div>
        </div>
        <div className="plan-layout">
          <section className="panel plan-tasks">
            <div className="panel-heading"><div><h2>Today’s focus</h2><p>Complete these to strengthen your highest-impact gaps.</p></div><span className="date-chip">Today · 18 Dec</span></div>
            {tasks.map(([title, type, duration, impact], i) => (
              <article className={`plan-task ${done.includes(i) ? "done" : ""}`} key={title}>
                <button className="task-check" onClick={() => setDone(done.includes(i) ? done.filter((x) => x !== i) : [...done, i])}>{done.includes(i) ? <Check /> : <Circle />}</button>
                <div><span className="task-type">{type}</span><h3>{title}</h3><p><Clock3 size={14} /> {duration} <b>{impact}</b></p></div>
                <button className="task-go" onClick={() => type === "Interview" ? setScreen("questions") : undefined}><ArrowRight size={18} /></button>
              </article>
            ))}
          </section>
          <aside className="plan-sidebar">
            <section className="panel">
              <h2>Interview countdown</h2>
              <div className="countdown"><div><strong>14</strong><span>DAYS</span></div><div><strong>06</strong><span>HOURS</span></div><div><strong>42</strong><span>MINS</span></div></div>
              <div className="milestone"><span><CheckCircle2 /> Resume verified</span><span><CheckCircle2 /> Role analysis complete</span><span><Circle /> Mock interview</span><span><Circle /> Final review</span></div>
            </section>
            <section className="panel next-action">
              <span className="section-label">RECOMMENDED NEXT</span>
              <h3>Start a 20-minute practice session</h3>
              <p>{firstGap} is your biggest remaining readiness gap.</p>
              <button className="button button--wide" onClick={() => setScreen("questions")}>Start practice <ArrowRight size={17} /></button>
            </section>
          </aside>
        </div>
      </div>
    </AppShell>
  );
}

export default function Home() {
  const [screen, setScreen] = useState<Screen>("home");
  const [role, setRole] = useState("");
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [resumeText, setResumeText] = useState("");
  const content = useMemo(() => {
    switch (screen) {
      case "onboarding": return <Onboarding setScreen={setScreen} role={role} setRole={setRole} />;
      case "upload": return <Upload setScreen={setScreen} role={role} setAnalysis={setAnalysis} setResumeText={setResumeText} />;
      case "review": return <Review setScreen={setScreen} role={role} resumeText={resumeText} />;
      case "analysis": return <Analysis setScreen={setScreen} role={role} analysis={analysis} />;
      case "questions": return <Questions setScreen={setScreen} role={role} analysis={analysis} />;
      case "interview": return <Interview setScreen={setScreen} role={role} analysis={analysis} />;
      case "feedback": return <Feedback setScreen={setScreen} role={role} analysis={analysis} />;
      case "plan": return <Plan setScreen={setScreen} role={role} analysis={analysis} />;
      default: return <><AppHeader screen={screen} setScreen={setScreen} /><Landing setScreen={setScreen} /></>;
    }
  }, [screen, role, analysis, resumeText]);

  return content;
}
