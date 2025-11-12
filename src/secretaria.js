import { GoogleGenAI } from "@google/genai";

import { allDefinitions as calendarDefinitions } from "./tools/calendar.js";
import { allDefinitions as emailDefinitions } from "./tools/email.js";


const ai = new GoogleGenAI({ apiKey: process.env.GOOGLE_GENAI_API_KEY });

const allDefinitions = calendarDefinitions.concat(emailDefinitions);
const allDeclarations = allDefinitions.map(def => def.declarations);
const allFunctions = Object.fromEntries(allDefinitions.map(def => [def.declarations.name, def.function]));

const contents = [
  {
    role: "user",
    parts: [{ text: "Quais eventos tenho para hoje?" }]
  }
];

var response = await ai.models.generateContent({
  model: "gemini-2.5-flash",
  contents: contents,
  config: {
    tools: [{ functionDeclarations: allDeclarations }]
  }
});

while (response.functionCalls) {
  const functionCall = response.candidates[0].content.parts[0].functionCall;

  const functionToExecute = functionCall.name;
  const functionParams = functionCall.args;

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

  response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: contents,
    config: {
      tools: [{ functionDeclarations: allDeclarations }]
    }
  });
}


console.log(response.candidates[0].content.parts[0]);