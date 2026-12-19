// Types mirror api/src/content.ts
export type Job = {
  when: string;
  role: string;
  org: string;
  place: string;
  current?: boolean;
  points: string[];
  tools?: string[];
};
export type Build = { title: string; where: string; area: "Healthcare" | "Energy"; text: string; featured?: boolean; slug?: string; visual?: "lookalike" | "themes" | "pillars" | "forecast" | "trading" | "plantmap" | "tracker" };
export type Project = { year: string; title: string; stack: string[]; text: string };
export type Cert = { name: string; issuer: string; date: string; url?: string };
export type ResumeJob = { role: string; org: string; place: string; when: string; about: string; points: string[] };
export type ResumeEntry = { title: string; place?: string; sub: string; when: string; points: string[] };
export type Resume = {
  links: { label: string; href: string }[];
  education: ResumeEntry[];
  jobs: ResumeJob[];
  projects: ResumeEntry[];
  skills: { group: string; items: string }[];
  certs: string[];
};

export type CaseStudy = {
  slug: string;
  title: string;
  summary: string;
  where: string;
  when: string;
  myRole: string;
  tools: string[];
  visual: "lookalike" | "forecast";
  problem: string;
  approach: string[];
  result: string[];
};

export type Profile = {
  name: string;
  role: string;
  intro: string;
  location: string;
  openTo?: string;
  tools: string[];
  impact: { value: number; suffix?: string; label: string }[];
  email: string;
  links: { linkedin: string; github: string };
  jobs: Job[];
  builds: Build[];
  cases: CaseStudy[];
  projects: Project[];
  skills: { group: string; items: string[] }[];
  award: { title: string; event: string; text: string };
  certs: Cert[];
  education: { school: string; degree: string; years: string }[];
  resume?: Resume;
};

const API_URL = process.env.API_URL ?? "http://localhost:4000";

export async function getProfile(): Promise<Profile> {
  // Always read the latest content, so a content change never meets an older saved copy
  const res = await fetch(`${API_URL}/api/profile`, { cache: "no-store" });
  if (!res.ok) throw new Error(`Profile request failed with ${res.status}`);
  const data = (await res.json()) as Partial<Profile>;
  // Fill in any list the API didn't send, so the page never breaks on a missing field
  return {
    ...data,
    tools: data.tools ?? [],
    impact: data.impact ?? [],
    jobs: data.jobs ?? [],
    builds: data.builds ?? [],
    cases: data.cases ?? [],
    projects: data.projects ?? [],
    skills: data.skills ?? [],
    certs: data.certs ?? [],
    education: data.education ?? [],
  } as Profile;
}
