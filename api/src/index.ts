import { serve } from "@hono/node-server";
import { getConnInfo } from "@hono/node-server/conninfo";
import { Hono } from "hono";
import { cors } from "hono/cors";
import { secureHeaders } from "hono/secure-headers";
import { allow, contactSchema, saveMessage } from "./contact.js";
import { profile } from "./content.js";

const origins = (process.env.WEB_ORIGIN ?? "http://localhost:3000").split(",").map((s) => s.trim());

const app = new Hono();

app.use("*", secureHeaders());
app.use("/api/*", cors({ origin: origins, allowMethods: ["GET", "POST"], allowHeaders: ["Content-Type"] }));

app.get("/api/health", (c) => c.json({ ok: true }));

app.get("/api/profile", (c) => {
  c.header("Cache-Control", "public, max-age=300");
  return c.json(profile);
});

app.post("/api/contact", async (c) => {
  const ip = c.req.header("x-forwarded-for")?.split(",")[0]?.trim() || getConnInfo(c).remote.address || "unknown";
  if (!allow(ip)) {
    return c.json({ error: "Too many messages from your connection. Try again in 10 minutes." }, 429);
  }

  const body = await c.req.json().catch(() => null);
  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const fields: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      fields[key] ??= issue.message;
    }
    return c.json({ error: "Check the highlighted fields.", fields }, 400);
  }

  // Bots fill the hidden field: accept silently, save nothing
  if (parsed.data.website) return c.json({ ok: true });

  try {
    await saveMessage(parsed.data, ip);
  } catch (err) {
    console.error("contact: could not save message", err);
    return c.json({ error: "Your message couldn’t be saved. Email me directly instead." }, 500);
  }
  return c.json({ ok: true });
});

app.notFound((c) => c.json({ error: "Not found" }, 404));

// Vercel runs the exported app as a function; locally we start a Node server.
export default app;

if (!process.env.VERCEL) {
  const port = Number(process.env.PORT ?? 4000);
  serve({ fetch: app.fetch, port }, (info) => {
    console.log(`API listening on http://localhost:${info.port}`);
  });
}
