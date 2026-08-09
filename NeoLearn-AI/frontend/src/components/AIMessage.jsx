import React from "react";
import "../styles/AIMessage.css";


function AIMessage({message,type="ai"}){

return(

<div className={`message-box ${type}`}>

<div className="message-icon">

{
type==="ai" ? "🤖":"👤"
}

</div>


<div className="message-text">
{message}
</div>


</div>

);

}


export default AIMessage;