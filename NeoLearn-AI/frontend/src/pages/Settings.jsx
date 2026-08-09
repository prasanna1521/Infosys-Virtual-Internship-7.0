import React, {useState} from "react";
import {useNavigate} from "react-router-dom";

import "../styles/Settings.css";


function Settings(){

const navigate = useNavigate();


const user =
JSON.parse(
localStorage.getItem("user")
) || {
name:"Learner",
email:"student@gmail.com"
};


const [darkMode,setDarkMode]=useState(false);

const [notifications,setNotifications]=useState(true);



function logout(){

localStorage.removeItem("user");

navigate("/login");

}



function toggleTheme(){

setDarkMode(!darkMode);

document.body.className =
!darkMode ? "dark-theme" : "";

}



return(

<div className="settings-page">


<h1>
⚙️ Settings
</h1>



<div className="settings-card">


<h2>
Profile
</h2>


<div className="profile-info">

<p>
👤 Name:
{user.name}
</p>


<p>
📧 Email:
{user.email}
</p>


</div>


</div>





<div className="settings-card">


<h2>
Preferences
</h2>



<div className="setting-row">


<span>
🌙 Dark Mode
</span>


<input

type="checkbox"

checked={darkMode}

onChange={toggleTheme}

/>


</div>



<div className="setting-row">


<span>
🔔 Notifications
</span>


<input

type="checkbox"

checked={notifications}

onChange={
()=>setNotifications(!notifications)
}

/>


</div>



</div>





<div className="settings-card">


<h2>
Learning Settings
</h2>


<p>
📚 Current Goal:
Improve English Communication
</p>


<p>
🎯 Daily Target:
30 Minutes
</p>


</div>





<button

className="logout-btn"

onClick={logout}

>

Logout

</button>



</div>

);


}


export default Settings;