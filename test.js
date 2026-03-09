require("dotenv").config();

const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.AI_API_KEY
});

async function test() {
  const response = await ai.models.generateContent({
    model: "gemini-2.0-flash",
    contents: "Explain recursion in simple terms."
  });

  console.log(response.text);
}

test();