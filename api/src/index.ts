import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { cors } from "hono/cors";
import { secureHeaders } from "hono/secure-headers";
import { profile } from "./content.js";

const origins = (process.env.WEB_ORIGIN ?? "http://localhost:3000").split(",").map((s) => s.trim());

const app = new Hono();

app.use("*", secureHeaders());
app.use("/api/*", cors({ origin: origins, allowMethods: ["GET"] }));

app.get("/api/health", (c) => c.json({ ok: true }));

app.get("/api/profile", (c) => {
  c.header("Cache-Control", "public, max-age=300");
  return c.json(profile);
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
