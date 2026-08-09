import quizzes from "../data/quizzes";



// Get quiz questions

export function getQuizByLesson(id){


return quizzes.filter(

quiz =>
quiz.lessonId === Number(id)

);


}



// Calculate score

export function calculateQuizScore(
answers,
questions
){


let score=0;



questions.forEach(
(question,index)=>{


if(
answers[index] ===
question.answer
){

score++;

}


});


return score;

}



// Save quiz result

export function saveQuizResult(result){


let quizHistory =

JSON.parse(

localStorage.getItem(
"quizHistory"

)

)||[];



quizHistory.push(result);



localStorage.setItem(

"quizHistory",

JSON.stringify(quizHistory)

);


}