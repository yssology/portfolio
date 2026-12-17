import { appendFile, mkdir } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import nodemailer from "nodemailer";
import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Enter your name").max(100),
  email: z.email("Enter a valid email address").max(200),
  message: z.string().trim().min(10, "Write at least 10 characters").max(5000),
  // Honeypot: real visitors never see or fill this field
  website: z.string().max(500).optional().default(""),
});

export type ContactMessage = z.infer<typeof contactSchema>;

const file = resolve(process.env.MESSAGES_FILE ?? "data/messages.jsonl");

const mailer =
  process.env.SMTP_HOST && process.env.SMTP_USER
    ? nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT ?? 587),
        secure: Number(process.env.SMTP_PORT) === 465,
        auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
      })
    : null;

export async function saveMessage(msg: ContactMessage, ip: string) {
  const record = { name: msg.name, email: msg.email, message: msg.message, ip, receivedAt: new Date().toISOString() };
  await mkdir(dirname(file), { recursive: true });
  await appendFile(file, JSON.stringify(record) + "\n", "utf8");

  if (mailer) {
    await mailer.sendMail({
      from: process.env.SMTP_USER,
      to: process.env.CONTACT_TO ?? process.env.SMTP_USER,
      replyTo: msg.email,
      subject: `Portfolio message from ${msg.name}`,
      text: `${msg.message}\n\n— ${msg.name} <${msg.email}>`,
    });
  }
}

// Simple in-memory limit: 5 messages per IP every 10 minutes
const hits = new Map<string, number[]>();
export function allow(ip: string, limit = 5, windowMs = 10 * 60_000) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= limit) return false;
  recent.push(now);
  hits.set(ip, recent);
  return true;
}
