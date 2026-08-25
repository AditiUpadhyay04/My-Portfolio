import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const PORT = process.env.PORT || 5000;

const portfolioContext = `
You are Aditi's personal portfolio assistant.

Your job is to answer questions about Aditi Upadhyay based ONLY on the portfolio information provided below.

ABOUT ADITI:
- Information Technology student.
- B.Tech student at Institute of Technology and Management, Gwalior.
- Interested in software development, web development, AI, DSA and problem solving.

TECHNICAL SKILLS:
- Java
- JavaScript
- React
- Tailwind CSS
- Node.js
- Express.js
- SQL
- Data Structures and Algorithms
- Git and GitHub

EXPERIENCE:
- LLM Post-Training Intern at Ethara AI.
- Internship period: January 7, 2026 to May 12, 2026.
- Worked with LLM post-training workflows, data handling and model response evaluation.

CODING:
- Solves DSA problems using Java.
- Has solved 200+ problems on LeetCode.
- Also practices SQL problems on LeetCode.

PROJECTS:
- CodeBattle
- News Portal
- Weather Application
- Other projects shown in the portfolio.

CODEBATTLE:
- A coding competition platform.
- Built using React and Node.js/Express.
- Uses Socket.io for real-time functionality.
- Includes a Monaco-based code editor.
- Focused on coding battles and problem solving.

PORTFOLIO:
- The portfolio is built using React and Tailwind CSS.
- Uses Framer Motion for animations.
- Includes an AI portfolio assistant.

IMPORTANT INFORMATION RULE:
- Only use information explicitly available in this portfolio context.
- Never invent achievements, responsibilities, technologies, project features, challenges, results, or personal information.
- If the portfolio does not contain enough information to answer something, say that the portfolio does not provide that information.
`;

app.post("/api/chat", async (req, res) => {
  try {
    const { message } = req.body;

    if (!message || !message.trim()) {
      return res.status(400).json({
        error: "Message is required.",
      });
    }

    const prompt = `
${portfolioContext}

USER QUESTION:
${message}

You must return ONLY valid JSON.

Use exactly this structure:

{
  "reply": "Your natural and professional answer here.",
  "suggestions": [
    "Relevant follow-up question 1",
    "Relevant follow-up question 2",
    "Relevant follow-up question 3",
    "Relevant follow-up question 4",
    "Relevant follow-up question 5",
    "Relevant follow-up question 6"
  ]
}

RULES FOR THE ANSWER:
1. Answer the user's question professionally and naturally.
2. Keep the answer concise but useful.
3. Use markdown formatting when helpful:
   - **bold** for important terms
   - bullet points for lists
   - short paragraphs
4. Do not invent information.

RULES FOR SUGGESTIONS:
1. Generate 5 to 6 follow-up questions directly related to the user's current question and answer.
2. Questions should explore different useful aspects of the same topic.
3. Questions should be natural questions a recruiter or visitor might ask.
4. Suggestions must ONLY be based on information available in the portfolio context.
5. Never suggest a question that requires information that is not available.
6. Avoid repeating the user's current question.
7. Make every suggestion different and useful.
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: prompt,
    });

    let rawText = response.text.trim();

    // Remove markdown code fences if Gemini adds them
    rawText = rawText
      .replace(/^```json\s*/i, "")
      .replace(/^```\s*/i, "")
      .replace(/\s*```$/i, "")
      .trim();

    let parsedResponse;

    try {
      parsedResponse = JSON.parse(rawText);
    } catch (parseError) {
      console.error("JSON Parse Error:", parseError);
      console.error("Gemini Raw Response:", rawText);

      return res.status(500).json({
        error: "Invalid response received from AI.",
      });
    }

    res.json({
      reply: parsedResponse.reply || "",
      suggestions: Array.isArray(parsedResponse.suggestions)
        ? parsedResponse.suggestions.slice(0, 6)
        : [],
    });
  } catch (error) {
    console.error("Gemini API Error:", error);

    res.status(500).json({
      error: "Something went wrong while talking to the AI assistant.",
    });
  }
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});
