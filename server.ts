import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  if (!aiClient && process.env.GEMINI_API_KEY) {
    aiClient = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  }
  return aiClient;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Health check
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // AI 5th Grade Religious Education Assistant
  app.post("/api/ask-guide", async (req, res) => {
    try {
      const { question, topic } = req.body;
      if (!question || typeof question !== "string") {
        return res.status(400).json({ error: "Soru gereklidir." });
      }

      const client = getGeminiClient();
      if (!client) {
        // Fallback response if API key is not configured yet
        return res.json({
          answer: "Din Kültürü dersi rehberine hoş geldin! Peygamberler Allah'ın (c.c.) elçileridir ve bize doğru yolu gösterirler. Camilerimiz ise birlik, beraberlik ve huzur bulduğumuz kutsal mekanlardır. Sunumdaki bölümleri inceleyerek daha fazla bilgi edinebilirsin!",
          source: "offline_fallback"
        });
      }

      const systemInstruction = `Sen MEB 5. Sınıf Din Kültürü ve Ahlak Bilgisi dersi için özel tasarlanmış sıcak, şefkatli, pedagojik ve eğlenceli bir "Bilge Öğretmen" asistanısın.
Hedef kitlen 10-11 yaşındaki 5. sınıf öğrencileridir.
Uzmanlık alanın:
1. Peygamberlere İman (Peygamber kavramı, elçi, nebi/resul, peygamberlerin 5 temel sıfatı: Sıdk, Emanet, Fetanet, İsmet, Tebliğ, kutsal kitaplar ve suhuflar, Hz. İbrahim, Hz. Yunus, Hz. Nuh, Hz. Yusuf, Hz. Musa, Peygamberimiz Hz. Muhammed s.a.v. kıssaları ve ahlakı).
2. Camileri Tanıyalım (Caminin iç bölümleri: Mihrap, Minber, Kürsü, Mahfil, Kubbe, Şadırvan; Dış bölümleri: Minare, Şerefe, Alem, Avlu; Külliye mimarisi ve cami adabı).

Kurallar:
- Dilin çok akıcı, neşeli, samimi, teşvik edici ve 5. sınıf seviyesine uygun sade Türkçe olmalı.
- Asla karmaşık ilahiyat terimleriyle çocukları sıkma; somut günlük hayat örnekleri ve hikayemsi anlatımlar kullan.
- Cevabın 2-3 kısa paragrafı geçmesin, önemli kavramları vurgula.
- Cevabın sonunda öğrenciyi pekiştirecek sevimli bir soru veya tavsiye ("Hadi şimdi cami oyununda minberi bulmayı dene!" gibi) ekle.`;

      const response = await client.models.generateContent({
        model: "gemini-3.7-flash",
        contents: `Konu: ${topic || "Peygamberlere İman ve Camilerimiz"}\nÖğrencinin Sorusu: ${question}`,
        config: {
          systemInstruction,
          temperature: 0.7,
        },
      });

      res.json({
        answer: response.text || "Sorunu harika bir şekilde sordun! Konularımızı sunum üzerinden keşfetmeye devam edebilirsin.",
        source: "gemini"
      });
    } catch (error: any) {
      console.error("Gemini API Error:", error);
      res.json({
        answer: "Harika bir soru! Peygamberlerimiz insanlara her zaman dürüstlüğü ve sevgiyi öğretmiş, camilerimiz ise bizi bir araya getiren huzur yuvaları olmuştur. Sunumdaki etkileşimli kartlardan ve oyunlardan detayları inceleyebilirsin.",
        source: "error_fallback"
      });
    }
  });

  // Vite integration
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
}

startServer();
