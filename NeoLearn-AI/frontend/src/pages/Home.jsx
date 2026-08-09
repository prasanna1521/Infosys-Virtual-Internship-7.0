import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Home.css";


function Home(){

const navigate = useNavigate();


return(

<div className="home-page">


<nav className="navbar">

<h2>
🤖 NeoLearn AI
</h2>


<button
onClick={()=>navigate("/login")}
>
Login
</button>


</nav>





<section className="hero">


<div className="hero-content">


<h1>
Learn Smarter
<br/>
with NeoLearn AI
</h1>


<p>
AI Powered Literacy Assistant
for Reading, Writing and Communication Skills.
</p>


<button

onClick={()=>navigate("/login")}

>

Start Learning

</button>


</div>




<div className="hero-image">

<div className="ai-card">

🤖

<h2>
Your AI Tutor
</h2>


<p>
Personalized lessons
for every learner
</p>


</div>


</div>



</section>







<section className="features">


<div className="feature-card">

<h2>
📚
</h2>

<h3>
50+ Lessons
</h3>

<p>
Learn through structured daily lessons.
</p>

</div>





<div className="feature-card">

<h2>
🧠
</h2>

<h3>
AI Assessment
</h3>

<p>
Detect your skill level automatically.
</p>

</div>





<div className="feature-card">

<h2>
📈
</h2>

<h3>
Progress Tracking
</h3>

<p>
Track your learning journey every day.
</p>

</div>



</section>



</div>

);

}


export default Home;