const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.AI_API_KEY);

async function generateAI(userInput, mode) {

  let prompt = "";

  if (mode === "explain") {
    prompt = `You are an experienced university instructor.
Explain the concept clearly in simple language.
Limit response to 150 words.

Concept: ${userInput}`;
  }

  else if (mode === "summarize") {
    prompt = `Summarize the following text in clear bullet points.

Text:
${userInput}`;
  }

  else if (mode === "improve") {
    prompt = `Improve the writing quality of the following text.

Text:
${userInput}`;
  }

  else if (mode === "mcq") {
    prompt = `Generate 3 multiple choice questions in JSON format.

{
 "questions":[
  {
   "question":"",
   "options":["A","B","C","D"],
   "answer":""
  }
 ]
}

Topic: ${userInput}`;
  }

  const model = genAI.getGenerativeModel({
    model: "gemini-1.5-flash"
  });

  const result = await model.generateContent({
    contents: [{ role: "user", parts: [{ text: prompt }] }]
  });

  return result.response.text();
}

module.exports = generateAI;