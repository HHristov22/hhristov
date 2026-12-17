/* global process, Buffer */
import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import { deliverContact } from "./api/contact";

export default defineConfig(({ mode }) => {
  const env = { ...loadEnv(mode, process.cwd(), ""), ...process.env };
  return {
    plugins: [react(), {
      name: "local-contact-api",
      configureServer(server) {
        server.middlewares.use("/api/contact", async (req, res) => {
          res.setHeader("Content-Type", "application/json");
          res.setHeader("Cache-Control", "no-store");
          const reply = (status, body) => { res.statusCode = status; res.end(JSON.stringify(body)); };
          if (req.method !== "POST") {
            res.setHeader("Allow", "POST");
            return reply(405, { error: "Method Not Allowed" });
          }
          try {
            let raw = "";
            for await (const chunk of req) {
              raw += chunk;
              if (Buffer.byteLength(raw) > 65536) return reply(413, { error: "Message is too large." });
            }
            const result = await deliverContact(JSON.parse(raw), env);
            reply(result.status, result.body);
          } catch {
            reply(400, { error: "Invalid request." });
          }
        });
      },
    }],
  };
});
