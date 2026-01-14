const { GoogleGenerativeAI } = require("@google/generative-ai");
require('dotenv').config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function checkModels() {
  console.log("Checking available models for your API Key...");
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-pro" }); 
    
    console.log("--- Trying 'gemini-pro' ---");
    const result = await model.generateContent("Test");
    console.log("'gemini-pro' WORKS!");
  } catch (error) {
    console.log("'gemini-pro' Failed.");
    
    try {
        console.log("--- Trying 'gemini-1.0-pro' ---");
        const model2 = genAI.getGenerativeModel({ model: "gemini-1.0-pro" });
        await model2.generateContent("Test");
        console.log("'gemini-1.0-pro' WORKS!");
    } catch (err2) {
        console.log("'gemini-1.0-pro' Failed.");
    }
  }
}

checkModels();