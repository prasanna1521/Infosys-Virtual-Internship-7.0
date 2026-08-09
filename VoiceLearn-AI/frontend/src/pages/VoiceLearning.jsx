import React from "react";

import {
FaMicrophone,
FaRobot,
FaChartLine
} from "react-icons/fa";


import "../styles/VoiceLearning.css";



const VoiceLearning =()=>{


return(


<div className="voice-learning">


<h1>

🎤 Voice Learning

</h1>


<p>

Learn speaking skills using AI powered practice.

</p>



<div className="voice-cards">



<div>

<FaMicrophone/>

<h3>
Practice Voice
</h3>

<p>
Record your speech and improve pronunciation.
</p>

</div>





<div>

<FaRobot/>

<h3>
AI Analysis
</h3>

<p>
Get instant feedback from AI.
</p>

</div>






<div>

<FaChartLine/>

<h3>
Track Growth
</h3>

<p>
Monitor your speaking improvement.
</p>

</div>



</div>



</div>


);


};


export default VoiceLearning;