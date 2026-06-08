import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";

dotenv.config();

const PORT = 3000;
const FASTAPI_URL = process.env.FASTAPI_URL || "http://localhost:8000";

// Prospect ID mapping — Stitch IDs → FastAPI IDs
const PROSPECT_ID_MAP: Record<string, string> = {
  "acme-corp": "prospect-001",
  "nexus-systems": "prospect-002",
  "zion-cloud": "prospect-003",
  "wayne-enterprises": "prospect-001", // fallback to Sarah for demo
};

async function startServer() {
  const app = express();
  app.use(express.json());

  // Health check
  app.get("/api/health", async (req, res) => {
    try {
      const r = await fetch(`${FASTAPI_URL}/health`);
      const data = await r.json();
      res.json({ status: "nominal", fastapi: data });
    } catch {
      res.json({ status: "nominal", fastapi: "unreachable" });
    }
  });

  // Main chat endpoint — bridges to FastAPI
  app.post("/api/chat", async (req, res) => {
    try {
      const {
        messages,
        companyName,
        stakeholder,
        stage,
        value,
        summary,
        memoryList,
      } = req.body;

      // Get the last user message
      const lastMessage =
        messages?.[messages.length - 1]?.text ||
        messages?.[messages.length - 1]?.content ||
        "";

      // Find the prospect ID from company name
      let prospectId = "prospect-001"; // default to Sarah Chen
      if (companyName) {
        const lower = companyName.toLowerCase().replace(/\s+/g, "-");
        prospectId = PROSPECT_ID_MAP[lower] || "prospect-001";
      }

      // Call FastAPI backend
      const fastapiRes = await fetch(`${FASTAPI_URL}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prospect_id: prospectId,
          message: lastMessage,
        }),
      });

      if (!fastapiRes.ok) {
        throw new Error(`FastAPI error: ${fastapiRes.status}`);
      }

      const data = await fastapiRes.json();

      // Return in the format the Stitch frontend expects
      return res.json({
        id: `msg-${Date.now()}`,
        sender: "hindsight",
        text: data.reply,
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
        modelDetails: `${data.model_used} · complexity ${data.complexity_score}/10`,
        cost: `$${data.cost?.toFixed(4) || "0.0000"}`,
      });
    } catch (error: any) {
      console.error("Chat bridge error:", error.message);

      // Graceful fallback when FastAPI is down
      return res.json({
        id: `msg-err-${Date.now()}`,
        sender: "hindsight",
        text: `### Memory Stream Offline\n\nUnable to reach the Hindsight AI backend.\n\nMake sure FastAPI is running:\n\`\`\`\ncd backend && uvicorn main:app --reload\n\`\`\`\n\nThen try again.`,
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
        modelDetails: "Local Fallback",
        cost: "$0.0000",
      });
    }
  });

  // Email drafting endpoint — bridges to FastAPI chat
  app.post("/api/email", async (req, res) => {
    try {
      const { companyName, stakeholder, context, nextAction } = req.body;

      const lower = (companyName || "")
        .toLowerCase()
        .replace(/\s+/g, "-");
      const prospectId = PROSPECT_ID_MAP[lower] || "prospect-001";

      const prompt = `Draft a professional email to ${stakeholder} at ${companyName}. Context: ${context}. Goal: ${nextAction}. Write only the subject line and email body.`;

      const fastapiRes = await fetch(`${FASTAPI_URL}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prospect_id: prospectId,
          message: prompt,
        }),
      });

      const data = await fastapiRes.json();
      return res.json({ email: data.reply });
    } catch (err) {
      console.error(err);
      return res.json({
        email: `Subject: Follow-up from Hindsight AI\n\nDear ${req.body.stakeholder},\n\nThank you for your time. We look forward to moving forward.\n\nBest regards,\nHindsight AI Team`,
      });
    }
  });

  // Vite dev server
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Hindsight AI running on http://localhost:${PORT}`);
    console.log(`Bridging to FastAPI at ${FASTAPI_URL}`);
  });
}

startServer().catch(console.error);