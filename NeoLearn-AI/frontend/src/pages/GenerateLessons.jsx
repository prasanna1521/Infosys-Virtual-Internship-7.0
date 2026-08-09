// src/pages/GenerateLessons.jsx

import React, {useState} from "react";
import {generateLessons} from "../services/aiLessonService";
import {useNavigate} from "react-router-dom";


function GenerateLessons(){

const [loading,setLoading] = useState(false);

const navigate = useNavigate();



const handleGenerate = async()=>{


try{


setLoading(true);



const lessons = await generateLessons();



console.log(
"Generated Lessons:",
lessons
);



// IMPORTANT: Save AI lessons

localStorage.setItem(
"lessons",
JSON.stringify(lessons)
);



alert(
`${lessons.length} Lessons Generated Successfully`
);



navigate("/lessons");



}

catch(error){


console.log(
"Generation Error:",
error
);


alert(
"Generation Failed"
);


}


setLoading(false);


};





return(

<div>


<h1>
🤖 AI Lesson Generator
</h1>



<p>
Generate unique English lessons using AI
</p>



<button

onClick={handleGenerate}

disabled={loading}

>

{

loading

?

"🤖 AI is generating lessons..."

:

"Generate 50+ Lessons"

}


</button>



</div>

);


}


export default GenerateLessons;