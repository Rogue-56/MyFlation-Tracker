require('dotenv').config();

const API_KEY = process.env.GEMINI_API_KEY;

async function getModels() {
  console.log("Contacting Google API to find valid models...");
  
  const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${API_KEY}`;
  
  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data.error) {
      console.error("API Error:", data.error.message);
      return;
    }

    console.log("\nAVAILABLE MODELS FOR YOU:");
    if (data.models) {
      data.models.forEach(model => {
        if (model.supportedGenerationMethods && model.supportedGenerationMethods.includes("generateContent")) {
            console.log(`- ${model.name.replace('models/', '')}`);
        }
      });
    } else {
      console.log("No models found. Check your API Key permissions.");
    }
  } catch (error) {
    console.error("Network/Script Error:", error.message);
  }
}

getModels();
