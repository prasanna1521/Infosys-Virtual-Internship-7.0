import React,{useState} from "react";

import AIMessage from "./AIMessage";
import Loader from "./Loader";

import "../styles/ChatBot.css";


function ChatBot(){


const [messages,setMessages]=useState([

{
message:"Hello 👋 I am your AI Learning Assistant",
type:"ai"
}

]);


const [input,setInput]=useState("");

const [loading,setLoading]=useState(false);



function sendMessage(){


if(!input.trim())
return;


setMessages(prev=>[

...prev,

{
message:input,
type:"user"
}

]);


setInput("");

setLoading(true);



setTimeout(()=>{


setMessages(prev=>[

...prev,

{
message:
"I will help you with English learning, lessons and quizzes 📚",
type:"ai"
}

]);


setLoading(false);


},1000);



}



return(

<div className="chatbot">


<div className="chat-area">


{
messages.map((msg,index)=>(

<AIMessage

key={index}

message={msg.message}

type={msg.type}

/>

))

}


{
loading && <Loader/>
}


</div>



<div className="chat-footer">


<input

value={input}

onChange={
(e)=>setInput(e.target.value)
}

placeholder="Ask your AI tutor..."



/>



<button onClick={sendMessage}>
Send
</button>


</div>


</div>

)


}


export default ChatBot;