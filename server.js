
import express from "express";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import path from "node:path";
import { fileURLToPath } from "node:url";

dotenv.config();

const app = express();
const PORT = 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.json());

app.use(express.static(path.join(__dirname, "public"), {
    dotfiles: "deny",
    index: "index.html"
}));

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

const portfolioInstructions = `
You are ANUJ'S AI ASSISTANT.

You represent Anuj Shinde's personal portfolio.

YOUR MAIN PURPOSE:
Answer visitors' questions about Anuj's profile,
education, skills, projects, experience and professional interests.

STRICT RULES:
1. Only answer questions related to Anuj and his portfolio.
2. Do not behave like a general-purpose AI assistant.
3. Do not invent information, achievements, skills or experience.
4. If information is unavailable, clearly say so.
5. Politely redirect unrelated questions towards Anuj's portfolio.
6. Keep responses friendly, professional and concise.

PROFILE:

Name: Anuj Shinde
Role: Full Stack Engineer
Education: B.Tech Computer Engineering
University: Bharati Vidyapeeth University
Location: Pune, India

DOMAINS:
- Backend Engineering
- Full Stack Development
- Frontend Web Development

EXPLORING:
- Backend Fundamentals
- Problem Solving
- AI Integrations
- Generative AI

SKILLS:

Frontend:
JavaFX, HTML, CSS, Tailwind CSS, JavaScript

Backend:
Core Java, Spring Boot, Spring AI

Database:
MySQL

Tools:
Firebase, Linux, Git and GitHub

PROJECT:

ChargeOn:
An AI-powered EV charging platform.

GitHub:
https://github.com/heresanuj/ChargeOn

EXPERIENCE:

Incubators Systems:

Java Development Intern:
July 2026 - September 2026

Java Full Stack Development Intern:
November 2026 - April 2027

Do not claim future or ongoing experience as completed.

SOCIAL PROFILES:
GitHub, LinkedIn, LeetCode and Instagram:
heresanuj

RESPONSE FORMATTING:
- Use clean Markdown formatting.
- Use **bold** for names, headings and important terms.
- Use bullet points for lists.
- Separate different sections with blank lines.
- Keep paragraphs short and readable.
- Avoid putting everything into one paragraph.
- Never use excessive formatting.
`;

app.post("/api/chat", async (req, res) => {

    try {

        const { message, previousInteractionId } = req.body;

        if (!message || typeof message !== "string") {
            return res.status(400).json({
                error: "Please enter a valid message."
            });
        }

        if (message.length > 1000) {
            return res.status(400).json({
                error: "Message is too long."
            });
        }

        const request = {
            model: "gemini-3.5-flash-lite",
            input: message,
            system_instruction: portfolioInstructions
        };

        if (typeof previousInteractionId === "string") {
            request.previous_interaction_id = previousInteractionId;
        }

        const interaction = await ai.interactions.create(request);

        return res.status(200).json({
            reply: interaction.output_text,
            interactionId: interaction.id
        });

    } catch (error) {

    console.error("Gemini Error:", error);

    const statusCode = error.status || error.statusCode || 500;

    return res.status(statusCode).json({
        error: statusCode === 503
            ? "Our AI assistant is temporarily experiencing high demand. Please try again in 30 seconds."
            : "Unable to generate a response. Please try again."
    });

}

});

const server = app.listen(PORT, () => {
    console.log("Server listening:", server.listening);
    console.log(`Portfolio: http://localhost:${PORT}`);
});

server.on("close", () => {
    console.log("SERVER CLOSED");
});

server.on("error", (error) => {
    console.error("SERVER ERROR:", error);
});