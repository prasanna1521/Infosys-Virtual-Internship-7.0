import { GoogleGenerativeAI } from "@google/generative-ai";


const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;



let model = null;



if (API_KEY) {

  const genAI = new GoogleGenerativeAI(API_KEY);


  model = genAI.getGenerativeModel({
   model:"gemini-2.0-flash",
  });

}




export async function generateAI(prompt) {


  if (!model) {

    console.warn(
      "Gemini API key missing. Using fallback."
    );

    return null;

  }



  try {


    const result =
      await model.generateContent(prompt);


    return result.response.text();



  } catch(error){


    console.error(
      "Gemini Error:",
      error
    );


    return null;


  }


}




// ================= CODE REVIEW =================


export async function reviewCode(code){


const prompt = `

You are an expert programming mentor.


Review this code:


${code}


Return:

1. Errors

2. Suggestions

3. Better Code

4. Explanation

5. Rating out of 10


`;



return await generateAI(prompt);



}





// ================= INTERVIEW EVALUATION =================


export async function evaluateInterview(
answer,
question
){


const prompt = `

You are an HR Interviewer.


Question:

${question}


Candidate Answer:

${answer}



Give:

1. Confidence Score /10

2. Communication Score /10

3. Grammar Score /10

4. Technical Score /10

5. Strengths

6. Weaknesses

7. Better Answer


Return simple English.

`;



return await generateAI(prompt);



}





// ================= WRITING CHECKER =================


export async function checkWriting(text){


const prompt = `

You are an English Writing Evaluator.


Student Writing:

${text}



Give:

1. Grammar mistakes

2. Better vocabulary

3. Sentence improvements

4. Score out of 10

5. Final feedback


Return plain text.

`;



return await generateAI(prompt);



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


    const lesson =
    await getAILesson(
      topic,
      "Beginner"
    );


    if(lesson){

      lessons.push(lesson);

    }


  }


  return lessons;

}