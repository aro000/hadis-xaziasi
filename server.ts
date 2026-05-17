import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { HADITHS } from "./src/data/hadiths";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// AI Setup
const ai = process.env.GEMINI_API_KEY ? new GoogleGenAI({ 
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: { headers: { 'User-Agent': 'aistudio-build' } }
}) : null;

// API Routes
app.get("/api/hadiths", (req, res) => {
  res.json(HADITHS);
});

app.post("/api/gemini/insight", async (req, res) => {
  if (!ai) {
    return res.status(500).json({ error: "Gemini API key not configured" });
  }

  const { hadithText } = req.body;
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Ushbu hadisning mazmunini bugungi kundagi oddiy inson tushunadigan juda sodda tilda tushuntirib ber. Kitobiy so'zlardan qoch, xuddi do'stingga maslahat bergandek gapir: "${hadithText}". Javob faqat o'zbek tilida, 2-3 jumlada bo'lsin.`,
    });
    res.json({ insight: response.text });
  } catch (error) {
    console.error("Gemini Error:", error);
    res.status(500).json({ error: "Xatolik yuz berdi" });
  }
});

async function startServer() {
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
