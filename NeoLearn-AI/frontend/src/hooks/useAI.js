import {useState} from "react";


function useAI(){


const [response,setResponse]=useState("");

const [loading,setLoading]=useState(false);



async function askAI(question){


if(!question)
return;



setLoading(true);



try{


// Future API connection here

setTimeout(()=>{


let answer = generateAIResponse(question);


setResponse(answer);


setLoading(false);


},800);



}

catch(error){

console.log(error);

setLoading(false);

}



}



function generateAIResponse(question){


question =
question.toLowerCase();



if(question.includes("noun")){


return "A noun is the name of a person, place, animal or thing. Example: Book, India, Rahul.";

}


if(question.includes("verb")){


return "A verb shows an action. Example: Run, Eat, Write.";

}


if(question.includes("grammar")){


return "Grammar helps us create correct sentences.";

}



return "I am your AI Learning Assistant. I can help you with English learning, vocabulary and lessons.";


}



return {


response,

loading,

askAI


};


}



export default useAI;