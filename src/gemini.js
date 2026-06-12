
const apikey="AIzaSyA61bhlPNWVP5sKGWK6l6um4oSbB-OGk4I"

import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
    apiKey:apikey

});

async function main(prompt) {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
  });
  //prompt=response.text;
  return response.text;
}

export default main;