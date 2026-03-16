import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const MOCK_DATA = {
  usernames: [
    {
      username: "cyber_ghost99",
      profiles: [
        { platform: "Twitter", url: "twitter.com/cyber_ghost99", status: "Active" },
        { platform: "GitHub", url: "github.com/cyber_ghost99", status: "Active" },
        { platform: "Reddit", url: "reddit.com/u/cyber_ghost99", status: "Inactive" }
      ],
      forumActivity: [
        { site: "HackForums", postCount: 42, lastSeen: "2023-10-15" },
        { site: "StackOverflow", postCount: 156, lastSeen: "2024-01-20" }
      ],
      emailPatterns: ["c****99@gmail.com", "ghost****@protonmail.com"]
    },
    {
      username: "alex_investigator",
      profiles: [
        { platform: "LinkedIn", url: "linkedin.com/in/alex-investigator", status: "Active" },
        { platform: "Instagram", url: "instagram.com/alex_investigator", status: "Private" }
      ],
      forumActivity: [
        { site: "OSINT.community", postCount: 89, lastSeen: "2024-02-28" }
      ],
      emailPatterns: ["alex.i****@company.com"]
    }
  ],
  emails: [
    {
      address: "target@example.com",
      domainInfo: {
        provider: "Google Workspace",
        mxRecords: ["aspmx.l.google.com"],
        isDisposable: false
      },
      associatedAccounts: ["Twitter", "LinkedIn", "Adobe", "Dropbox"],
      breaches: [
        { name: "Canva Breach (2019)", dataExposed: ["Emails", "Passwords", "Names"] },
        { name: "LinkedIn Leak (2021)", dataExposed: ["Professional Info", "Emails"] }
      ]
    }
  ],
  domains: [
    {
      domain: "secure-corp.net",
      whois: {
        registrar: "NameCheap Inc.",
        creationDate: "2015-05-12",
        expiryDate: "2026-05-12",
        registrant: "REDACTED FOR PRIVACY"
      },
      dns: {
        A: ["192.168.1.100"],
        MX: ["mail.secure-corp.net"],
        TXT: ["v=spf1 include:_spf.google.com ~all"]
      },
      subdomains: ["vpn.secure-corp.net", "mail.secure-corp.net", "dev.secure-corp.net", "api.secure-corp.net"]
    }
  ],
  timeline: [
    { date: "2023-01-10", event: "Domain secure-corp.net registered", category: "Infrastructure" },
    { date: "2023-03-15", event: "Username 'cyber_ghost99' first seen on GitHub", category: "Social" },
    { date: "2023-06-20", event: "Email target@example.com appeared in Canva breach", category: "Security" },
    { date: "2023-11-05", event: "New subdomain 'vpn.secure-corp.net' detected", category: "Infrastructure" },
    { date: "2024-02-12", event: "LinkedIn profile updated for Alex Investigator", category: "Social" }
  ]
};

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // --- API Routes ---

  app.get("/api/search/username/:username", (req, res) => {
    const { username } = req.params;
    const result = MOCK_DATA.usernames.find(u => u.username.toLowerCase() === username.toLowerCase());
    if (result) {
      res.json(result);
    } else {
      res.status(404).json({ error: "Username not found in simulation database." });
    }
  });

  app.get("/api/search/email/:email", (req, res) => {
    const { email } = req.params;
    const result = MOCK_DATA.emails.find(e => e.address.toLowerCase() === email.toLowerCase());
    if (result) {
      res.json(result);
    } else {
      res.status(404).json({ error: "Email not found in simulation database." });
    }
  });

  app.get("/api/search/domain/:domain", (req, res) => {
    const { domain } = req.params;
    const result = MOCK_DATA.domains.find(d => d.domain.toLowerCase() === domain.toLowerCase());
    if (result) {
      res.json(result);
    } else {
      res.status(404).json({ error: "Domain not found in simulation database." });
    }
  });

  app.get("/api/timeline", (req, res) => {
    res.json(MOCK_DATA.timeline);
  });

  // --- Gemini AI Analysis Route ---
  app.post("/api/analyze", async (req, res) => {
    const { data, context } = req.body;
    
    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({ error: "Gemini API key not configured." });
    }

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      
      const prompt = `
        You are an expert OSINT Investigator and Cybersecurity Trainer.
        Analyze the following OSINT data found during an investigation:
        
        Context: ${context}
        Data: ${JSON.stringify(data)}
        
        Provide a concise, professional analysis for a junior intern. 
        Include:
        1. Key takeaways from this data.
        2. Potential risks or vulnerabilities identified.
        3. Recommended next steps for the investigation.
        
        Keep it professional and educational.
      `;

      const result = await ai.models.generateContent({
        model: "gemini-1.5-flash",
        contents: [{ parts: [{ text: prompt }] }]
      });
      
      res.json({ analysis: result.text });
    } catch (error) {
      console.error("Gemini Error:", error);
      res.status(500).json({ error: "Failed to generate AI analysis." });
    }
  });

  // --- Vite Integration ---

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
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
