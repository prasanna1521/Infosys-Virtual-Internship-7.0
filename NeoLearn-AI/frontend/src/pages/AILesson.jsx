import React, { useEffect, useState } from "react";
import "../styles/AILesson.css";

import {
  getAILesson,
  saveCurrentLesson,
  getRecommendedTopic,
  saveCompletedTopic
} from "../services/aiLessonService";

import {
  checkWriting,
  reviewCode
} from "../services/aiService";


function AILesson() {


const [lesson,setLesson] = useState(null);

const [loading,setLoading] = useState(true);

const [answers,setAnswers] = useState({});

const [score,setScore] = useState(0);

const [submitted,setSubmitted] = useState(false);

const [completed,setCompleted] = useState(false);


const [writing,setWriting] = useState("");

const [writingResult,setWritingResult] = useState("");

const [code,setCode] = useState("");

const [codeResult,setCodeResult] = useState("");




useEffect(()=>{

 generateLesson();

},[]);





async function generateLesson(){

try{


setLoading(true);


const topic =
getRecommendedTopic();


const data =
await getAILesson(
topic.topic,
topic.level
);



saveCurrentLesson(data);


setLesson(data);



}
catch(error){

console.log(error);

setLesson(null);

}
finally{

setLoading(false);

}


}






function selectAnswer(index,value){

setAnswers({

...answers,

[index]:value

});

}





function submitQuiz(){


let total=0;


lesson.quiz.forEach(
(q,index)=>{


if(
answers[index]===q.answer
){

total++;

}


});


setScore(total);

setSubmitted(true);


}




function completeLesson(){


saveCompletedTopic(
lesson.title
);


setCompleted(true);


}






async function writingCheck(){


const result =
await checkWriting(
writing
);


setWritingResult(result);


}





async function codeCheck(){


const result =
await reviewCode(
code
);


setCodeResult(result);


}







if(loading){

return (

<div className="loading-page">

<h1>
🤖 AI is generating your lesson...
</h1>


</div>

);

}





if(!lesson){

return (

<div>

<h2>
Lesson generation failed
</h2>


<button onClick={generateLesson}>
Retry
</button>


</div>

);

}






return (

<div className="lesson-page">



<h1>
{lesson.title}
</h1>


<h3>
📘 Level : {lesson.level}
</h3>


<h3>
⭐ XP : {lesson.xp}
</h3>





<section className="lesson-card">

<h2>
🎯 Objectives
</h2>


<ul>

{
lesson.objectives?.map(
(item,index)=>(

<li key={index}>
{item}
</li>

)

)
}

</ul>


</section>







<section className="lesson-card">

<h2>
📖 Learn
</h2>


<p>
{lesson.learn}
</p>


</section>







<section className="lesson-card">

<h2>
✍ Practice
</h2>


{
lesson.practice?.map(
(item,index)=>(

<p key={index}>
{item}
</p>

)

)
}


</section>







<section className="lesson-card">

<h2>
📝 Writing Practice
</h2>


<textarea

rows="6"

value={writing}

onChange={
e=>setWriting(e.target.value)
}

/>


<button onClick={writingCheck}>
Check Writing
</button>


<pre>
{writingResult}
</pre>


</section>







<section className="lesson-card">

<h2>
💻 Coding Practice
</h2>


<textarea

rows="8"

value={code}

onChange={
e=>setCode(e.target.value)
}

/>


<button onClick={codeCheck}>
Review Code
</button>


<pre>
{codeResult}
</pre>


</section>







<section className="lesson-card">


<h2>
❓ Quiz
</h2>



{

lesson.quiz?.map(
(q,index)=>(


<div key={index}>


<h3>
{index+1}. {q.question}
</h3>



{

q.options.map(
(option,i)=>(


<label key={i}>


<input

type="radio"

name={"q"+index}

checked={
answers[index]===option
}

onChange={
()=>selectAnswer(index,option)
}

/>


{option}


</label>


)

)

}


</div>


)

)

}



<button onClick={submitQuiz}>

Submit Quiz

</button>


</section>







{

submitted &&

<div>

<h2>
🎉 Score : {score}/{lesson.quiz.length}
</h2>


<button onClick={completeLesson}>

✅ Complete Lesson

</button>


</div>

}



{

completed &&

<h3>
🎊 Lesson Completed
</h3>

}




<button onClick={generateLesson}>

🤖 Generate Next Lesson

</button>



</div>


);


}


export default AILesson;