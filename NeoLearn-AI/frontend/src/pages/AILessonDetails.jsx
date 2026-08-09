import React from "react";
import {useParams} from "react-router-dom";


function AILessonDetails(){


const {id}=useParams();


const lessons = JSON.parse(

localStorage.getItem("aiLessons")

) || [];



const lesson = lessons.find(

(item)=>String(item.id)===String(id)

);



if(!lesson){

return(

<h1>
Lesson Not Found
</h1>

);

}



return(

<div>


<h1>
{lesson.title}
</h1>


<h2>
📖 Learn
</h2>

<p>
{lesson.learn}
</p>



<h2>
📚 Reading
</h2>

<p>
{lesson.reading}
</p>



<h2>
✍ Writing
</h2>

<p>
{lesson.writingTask}
</p>



<h2>
🗣 Speaking
</h2>

<p>
{lesson.speakingTask}
</p>



<h2>
❓ Quiz
</h2>


{

lesson.quiz.map(

(q,index)=>(

<div key={index}>

<p>
{q.question}
</p>


{
q.options.map(

(option,i)=>(

<p key={i}>
{option}
</p>

)

)

}


</div>

)

)

}



</div>

);


}


export default AILessonDetails;