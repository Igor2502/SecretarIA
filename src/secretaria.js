import { GoogleGenAI } from "@google/genai";

import { allDefinitions as calendarDefinitions } from "./tools/calendar.js";
import { allDefinitions as emailDefinitions } from "./tools/email.js";

import readline from "readline";


const ai = new GoogleGenAI({ apiKey: process.env.GOOGLE_GENAI_API_KEY });

const allDefinitions = calendarDefinitions.concat(emailDefinitions);
const allDeclarations = allDefinitions.map(def => def.declarations);
const allFunctions = Object.fromEntries(allDefinitions.map(def => [def.declarations.name, def.function]));

const contents = [];

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

while (true) {
  const query = await new Promise(resolve => {
    rl.question("Voce: ", resolve);
  });

  contents.push({
    role: "user",
    parts: [{ text: query }]
  })

  var response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: contents,
    config: {
      tools: [{ functionDeclarations: allDeclarations }]
    }
  });

  while (response.functionCalls) {

    for (const func of response.functionCalls) {
      const functionToExecute = func.name;
      const functionParams = func.args;

      const fn = allFunctions[functionToExecute];

      const result = fn(functionParams);

      const functionResponse = {
        role: "user",
        parts: [{
          functionResponse: {
            name: functionToExecute,
            response: { result: result }
          }
        }]
      }

      contents.push(functionResponse);
    }

    response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: contents,
      config: {
        tools: [{ functionDeclarations: allDeclarations }]
      }
    });
  }

  console.log("IA: " + response.candidates[0].content.parts[0].text);
}