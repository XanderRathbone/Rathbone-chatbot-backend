const express = require('express');
const cors = require('cors');
const { OpenAI } = require('openai');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// 1. Enable CORS (Cross-Origin Resource Sharing)
// This is critical because your Framer website (rathbonewebco.com) 
// will be sending requests to your Render server.
app.use(cors());

// 2. Parse incoming JSON requests
app.use(express.json());

// 3. Initialize OpenAI
const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY, 
});

// 4. Test Route (To verify your server is running)
app.get('/', (req, res) => {
    res.send('Rathbone AI Chatbot Backend is running.');
});

// 5. Chat Route (Where Framer sends messages)
app.post('/api/chat', async (req, res) => {
    try {
        const { message } = req.body;

        if (!message) {
            return res.status(400).json({ error: "Message is required." });
        }

        // Call OpenAI API using the fast, cost-effective gpt-4o-mini model
        const completion = await openai.chat.completions.create({
            model: "gpt-4o-mini",
            messages: [
                { 
                    role: "system", 
                    content: "You are a helpful, professional, and friendly AI assistant for Rathbone Web Co. Rathbone Web Co. is a premium web development and digital agency. You answer user questions about web design, SEO, and digital marketing services. Keep responses brief, engaging, and professional." 
                },
                { role: "user", content: message }
            ],
        });

        const reply = completion.choices[0].message.content;
        res.json({ reply });

    } catch (error) {
        console.error("OpenAI error detail:", error);
        res.status(500).json({ reply: "I encountered a minor error. Please try again." });
    }
});

// 6. Start the Server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
