const express = require("express");
const router = express.Router();
const generateAI = require("../services/ai.service");

router.post("/generate", async (req, res) => {
  try {
    const { prompt, mode } = req.body;

    if (!prompt || !mode) {
      return res.status(400).json({ error: "Prompt and mode required" });
    }

    const response = await generateAI(prompt, mode);

    res.json({ response });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "AI generation failed" });
  }
});

module.exports = router;