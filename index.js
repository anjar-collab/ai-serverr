import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// 🔐 API DISIMPAN DI SINI (AMAN)
const OPENROUTER_KEY = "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";
const GEMINI_KEY = "AIzaSyDj_KinsPnIe57-VAgCXvhTdD8qFTK9YwY";

// fungsi ambil Gemini
async function getGemini(prompt) {
  try {
    const res = await fetch(
      https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${GEMINI_KEY},
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }]
        })
      }
    );

    const data = await res.json();
    return data.candidates?.[0]?.content?.parts?.[0]?.text || "";
  } catch {
    return "";
  }
}

// endpoint AI
app.post("/ai", async (req, res) => {
  const userMsg = req.body.messages?.slice(-1)[0]?.content || "";
  const gemini = await getGemini(userMsg);

  const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      "Authorization": Bearer ${OPENROUTER_KEY},
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: Tambahan:\n${gemini} },
        ...req.body.messages
      ]
    })
  });

  const data = await response.json();
  res.json(data);

});

app.listen(3000, () => console.log("Server jalan di http://localhost:3000"));