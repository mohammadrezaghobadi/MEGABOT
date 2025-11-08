import express from "express";
import cors from "cors";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: "YOUR_API_KEY",
});

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).send({
    message: "Hi Mohammad, Welcome To ChatGPT 🚀",
  });
});

app.post("/", async (req, res) => {
  const prompt = req.body.prompt;

  try {
    // تلاش برای گرفتن جواب واقعی از OpenAI
    const response = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        { role: "system", content: "You are a helpful assistant." },
        { role: "user", content: prompt },
      ],
      temperature: 0.7,
      max_tokens: 1000,
    });

    res.status(200).send({
      bot: response.choices[0].message.content,
    });

  } catch (error) {
    console.error("🔥 OpenAI API Error:", error.status, error.message);

    res.status(200).send({
      bot: `❌ (Fallback) نمی‌تونم به OpenAI وصل بشم.
اما برای تست: تو نوشتی → "${prompt}"`,
    });
  }
});

app.listen(4000, () => {
  console.log("✅ AI server started on: http://localhost:4000");
});
