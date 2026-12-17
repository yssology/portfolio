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
export type Build = { title: string; where: string; text: string; featured?: boolean; visual?: "lookalike" | "themes" | "pillars" | "forecast" | "trading" | "plantmap" | "tracker" };
export type Project = { year: string; title: string; stack: string[]; text: string };
export type Cert = { name: string; issuer: string; date: string; url?: string };
export type Profile = {
  name: string;
  role: string;
  intro: string;
  location: string;
  notes: string[];
  tools: string[];
  email: string;
  links: { linkedin: string; github: string };
  jobs: Job[];
  builds: Build[];
  projects: Project[];
  skills: { group: string; items: string[] }[];
  award: { title: string; event: string; text: string };
  certs: Cert[];
  education: { school: string; degree: string; years: string }[];
};

const API_URL = process.env.API_URL ?? "http://localhost:4000";

export async function getProfile(): Promise<Profile> {
  const res = await fetch(`${API_URL}/api/profile`, { next: { revalidate: 300 } });
  if (!res.ok) throw new Error(`Profile request failed with ${res.status}`);
  return res.json();
}
