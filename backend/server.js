const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();
const { GoogleGenerativeAI } = require("@google/generative-ai");

const app = express();
app.use(express.json());
app.use(cors());

// 1. DATABASE CONNECTION
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.error("❌ MongoDB Connection Error:", err));

// 2. MONGODB SCHEMA
const QueryLog = mongoose.model('QueryLog', new mongoose.Schema({
    query: String,
    answer: String,
    isUnsafe: Boolean,
    sources: [String],
    timestamp: { type: Date, default: Date.now }
}));

// 3. INITIALIZE GEMINI
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

// 4. SAFETY DETECTION
const checkSafety = (text) => {
    const riskyKeywords = ['pregnant', 'pregnancy', 'hernia', 'glaucoma', 'surgery', 'blood pressure', 'injury'];
    const found = riskyKeywords.filter(word => text.toLowerCase().includes(word));
    return { isUnsafe: found.length > 0, triggers: found };
};

// 5. THE RAG ENDPOINT
app.post('/ask', async (req, res) => {
    try {
        const { query } = req.body;
        const safety = checkSafety(query);

        // Simple Retrieval from your JSON file
        const yogaData = require('./yoga_data.json'); 
        const relatedDocs = yogaData.filter(doc => 
            query.toLowerCase().includes(doc.category.toLowerCase()) ||
            doc.content.toLowerCase().includes(query.toLowerCase().split(' ')[0])
        ).slice(0, 2);

        const contextString = relatedDocs.map(d => d.content).join("\n");
        const sourceTitles = relatedDocs.map(d => d.title);

        // Build the Prompt
        let instruction = "You are a professional Yoga Assistant. Use the context provided to answer.";
        if (safety.isUnsafe) {
            instruction += ` \nIMPORTANT: The user has health concerns: ${safety.triggers.join(", ")}. 
            - Start with: "Please consult a doctor before attempting these poses."
            - Suggest GENTLE alternatives only.`;
        }

        const prompt = `${instruction}\n\nContext: ${contextString}\n\nUser Question: ${query}`;

        // Call Gemini
        const result = await model.generateContent(prompt);
        const aiAnswer = result.response.text();

        // Save to MongoDB
        const log = await QueryLog.create({
            query,
            answer: aiAnswer,
            isUnsafe: safety.isUnsafe,
            sources: sourceTitles
        });

        res.json({
            id: log._id,
            answer: aiAnswer,
            isUnsafe: safety.isUnsafe,
            sources: sourceTitles
        });

    } catch (error) {
        console.error("Gemini Error:", error);
        res.status(500).json({ error: "AI Processing Failed" });
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Yoga Server running on port ${PORT}`));