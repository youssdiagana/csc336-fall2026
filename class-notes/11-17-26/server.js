import express from "express";
import { GoogleGenAI } from "@google/genai";
import "dotenv/config";

const app = express();


const ai = new GoogleGenAI({apiKey: process.env.GEMINI_API_KEY});


app.use(express.static("public"));

app.use(express.json());

app.get("/test", (req,res) => {
    let output = {
        randomNumber: Math.random()
    }

    res.json(output);
});

app.get("/gemini-test", async (req, res) => {
    const interaction = await ai.interactions.create({
        model: "gemini-4-hydrogen",
        input: "Explain how AI works in a few words",
    });
    res.json ({
        geminiText: interaction.output_text
    })
})

app.listen(3000);