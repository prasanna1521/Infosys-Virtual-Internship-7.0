import { generateAI } from "./geminiService";

/**
 * Generate a complete AI lesson
 */
export async function getAILesson(topic, level = "Beginner") {
  const prompt = `
You are NeoLearn AI.

You are an expert English Trainer,
Communication Trainer,
Soft Skills Trainer,
Programming Trainer,
Interview Coach.

Generate ONE completely NEW lesson.

Topic:
${topic}

Difficulty:
${level}

VERY IMPORTANT

Never repeat previous lessons.

Never repeat previous quiz questions.

The lesson should be practical.

Use simple English.

Return ONLY valid JSON.

Do NOT write markdown.

Do NOT write explanation.

Generate:

Title

XP

Objectives (5)

Theory (minimum 600 words)

Reading passage (minimum 300 words)

Practice activities (5)

Speaking task

Interview Questions (5)

JAM Topic

Writing Task

Coding Challenge (if programming)

One YouTube Embed URL

10 UNIQUE Quiz Questions

Every quiz question must contain

Question

4 Options

Correct Answer

Quiz questions MUST come ONLY from this lesson.

JSON FORMAT

{

"title":"",

"level":"",

"xp":100,

"objectives":[
"",
"",
"",
"",
""
],

"learn":"",

"reading":"",

"practice":[
"",
"",
"",
"",
""
],

"speaking":"",

"interview":[
"",
"",
"",
"",
""
],

"jam":"",

"writing":"",

"coding":"",

"video":"https://www.youtube.com/embed/example",

"quiz":[

{

"question":"",

"options":[
"",
"",
"",
""
],

"answer":""

}

]

}
`;

  try {
    const text = await generateAI(prompt);

    if(!text){

return {

title: topic,

level: level,

xp:100,


objectives:[
"Understand basics",
"Learn concepts",
"Practice regularly",
"Improve skills",
"Prepare interviews"
],


learn:
`${topic} is an important topic. Learn the fundamentals and apply them practically.`,


reading:
`This lesson explains ${topic} with examples and applications.`,


practice:[
"Read concepts",
"Solve examples",
"Write notes",
"Practice coding",
"Revise"
],


speaking:
"Explain this topic for one minute.",


writing:
"Write 150 words about this topic.",


coding:
"Create a small project using this concept.",


video:
"https://www.youtube.com/embed/rfscVS0vtbw",


quiz:[

{
question:`What is ${topic}?`,
options:[
"Programming Concept",
"Game",
"Movie",
"None"
],
answer:"Programming Concept"
},

{
question:"Why should we learn this?",
options:[
"Career growth",
"Nothing",
"Time pass",
"None"
],
answer:"Career growth"
}

]

};

}

    const cleaned = text
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    return JSON.parse(cleaned);
  } catch (error) {
    console.error(
  "Lesson Generation Error:",
  error.message
);

    return {
      title: topic,
      level,

      xp: 100,

      objectives: [
        "Learn fundamentals",
        "Practice concepts",
        "Improve communication",
        "Prepare for interview"
      ],

      learn:
        "AI lesson generation failed. Please try again.",

      reading:
        "Reading passage unavailable.",

      practice: [
        "Practice exercise 1",
        "Practice exercise 2",
        "Practice exercise 3",
        "Practice exercise 4"
      ],

      speaking:
        "Introduce today's topic in your own words for one minute.",

      interview: [
        "Explain this topic.",
        "Give a real-life example.",
        "Where is this concept used?",
        "Why is it important?"
      ],

      jam:
        "Speak for one minute about today's topic.",

      writing:
        "Write 150 words about today's lesson.",

      quiz: []
    };
  }
}

/**
 * Store current lesson
 */
export function saveCurrentLesson(lesson) {
  localStorage.setItem(
    "currentLesson",
    JSON.stringify(lesson)
  );
}

/**
 * Read current lesson
 */
export function getCurrentLesson() {
  const data = localStorage.getItem("currentLesson");

  return data ? JSON.parse(data) : null;
}

/**
 * Remove lesson
 */
export function clearLesson() {
  localStorage.removeItem("currentLesson");
}

export function getRecommendedTopic(){

  const topics = [

    {
      topic:"Python Basics",
      level:"Beginner"
    },

    {
      topic:"Java Programming",
      level:"Beginner"
    },

    {
      topic:"Data Structures",
      level:"Intermediate"
    },

    {
      topic:"Machine Learning",
      level:"Intermediate"
    },

    {
      topic:"Artificial Intelligence",
      level:"Beginner"
    }

  ];


  return topics[
    Math.floor(
      Math.random()*topics.length
    )
  ];

}



export function saveCompletedTopic(title){


  const completed =

  JSON.parse(
    localStorage.getItem("completedTopics")
  ) || [];



  completed.push(title);



  localStorage.setItem(

    "completedTopics",

    JSON.stringify(completed)

  );


}

// ================= GENERATE MULTIPLE LESSONS =================

export async function generateLessons(
  topics = [
    "Python Basics",
    "Java Programming",
    "Data Structures",
    "Machine Learning",
    "Artificial Intelligence"
  ]
){

  const lessons = [];


  for(const topic of topics){

    const lesson = await getAILesson(
      topic,
      "Beginner"
    );


    if(lesson){

      lessons.push(lesson);

    }

  }


  return lessons;

}