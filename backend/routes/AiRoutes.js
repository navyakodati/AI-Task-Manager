const express = require("express");
const { GoogleGenAI } = require("@google/genai"); 

const router = express.Router();

router.post("/ask", async (req, res) => {
    try {
        const { prompt } = req.body;

        const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

        // Force Gemini to build a real schedule instead of giving general advice
        let structuredPrompt = prompt;
        
        if (prompt.includes("daily study plan")) {
            structuredPrompt = `
            You are an expert student mentor. Create a realistic, highly specific daily hourly timetable based on this request: "${prompt}".
            
            Provide the output strictly as a structured schedule with time slots (e.g., 9:00 AM - 11:00 AM) and specific topics to study. 
            Use clear, readable bullet points. Do not give general advice, rules, or introductory text.
            `;
        } else if (!prompt.includes("Task Title:")) {
            // General backup template for other dashboard buttons
            structuredPrompt = `
            You are an expert productivity assistant. Act on the following request: "${prompt}".
            Provide your response strictly in clean, clear bullet points. No conversational filler.
            `;
        }

        const aiResult = await ai.models.generateContent({
            model: "gemini-2.5-flash", 
            contents: structuredPrompt,
        });

        res.json({
            response: aiResult.text, 
        });

    } catch (error) {
        console.error("Gemini Modern API Error:", error);
        res.status(500).json({
            message: "AI Error",
        });
    }
});

module.exports = router;