import React from "react";
import {useLocation,useNavigate} from "react-router-dom";


function QuizResult(){

const location = useLocation();
const navigate = useNavigate();


const score =
location.state?.score || 0;


const xp =
score * 10;



localStorage.setItem(
"xp",
xp
);



return(

<div>

<h1>
🎉 Quiz Completed
</h1>


<h2>
Score: {score}/5
</h2>


<h2>
⭐ XP Earned: {xp}
</h2>


<button
onClick={()=>navigate("/dashboard")}
>
Go Dashboard
</button>


</div>

)

}


export default QuizResult;