import { GoogleGenerativeAI } from "@google/generative-ai";


const API_KEY = import.meta.env.VITE_GEMINI_KEY || import.meta.env.VITE_GEMINI_API_KEY;



export async function generateAI(prompt){

    console.log("Using demo AI");

    return fallbackResponse(prompt);

}


function fallbackResponse(prompt){

return JSON.stringify({

title: "Artificial Intelligence Basics",

level: "Beginner",

xp: 100,

objectives: [
"Understand what Artificial Intelligence is",
"Learn real world AI applications",
"Understand machine learning basics",
"Know benefits of AI",
"Practice AI concepts"
],

theory:
"Artificial Intelligence (AI) is a technology that allows machines to perform tasks that normally require human intelligence. AI systems can learn from data, recognize patterns, make decisions and solve problems. Today AI is used in many areas like healthcare, education, banking, transportation and communication.",

reading:
"Artificial Intelligence is becoming an important part of modern life. Many applications that people use daily are powered by AI. Voice assistants, recommendation systems and smart applications use AI techniques to provide better experiences.",

practices:[
"Explain AI in your own words",
"Find five AI applications around you",
"Discuss advantages of AI",
"Create a list of AI tools",
"Practice explaining AI concepts"
],

speaking:
"Explain Artificial Intelligence and its importance in daily life.",

interview:[
"What is Artificial Intelligence?",
"Difference between AI and Machine Learning?",
"Where is AI used?",
"What are benefits of AI?",
"What are challenges of AI?"
],

jam:
"Artificial Intelligence: Boon or Challenge",

writing:
"Write an article about Artificial Intelligence.",

coding:
"Create a simple AI based chatbot idea.",

video:
"https://www.youtube.com/embed/example",

quiz:[
{
question:"What is AI?",
options:[
"Artificial Intelligence",
"Internet",
"Database",
"Hardware"
],
answer:"Artificial Intelligence"
},
{
question:"AI helps machines to?",
options:[
"Learn and solve problems",
"Only store files",
"Print documents",
"Play games only"
],
answer:"Learn and solve problems"
}
]

});

}