import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../styles/Register.css";

function Register() {

  const navigate = useNavigate();

  const [name,setName]=useState("");
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");

  const handleRegister=(e)=>{
      e.preventDefault();

      if(name==="" || email==="" || password===""){
          alert("Please fill all fields");
          return;
      }

      localStorage.setItem("username",name);
      localStorage.setItem("user",email);

      alert("Registration Successful");

      navigate("/login");
  }

  return(

<div className="register-container">

<div className="register-card">

<h1>Create Account</h1>

<form onSubmit={handleRegister}>

<input
type="text"
placeholder="Full Name"
value={name}
onChange={(e)=>setName(e.target.value)}
/>

<input
type="email"
placeholder="Email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
/>

<input
type="password"
placeholder="Password"
value={password}
onChange={(e)=>setPassword(e.target.value)}
/>

<button type="submit">
Register
</button>

</form>

<p>

Already have an account?

<Link to="/login"> Login</Link>

</p>

</div>

</div>

  )

}

export default Register;