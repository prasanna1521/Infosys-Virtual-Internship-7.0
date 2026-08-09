import React, { useState } from "react";
import { Link } from "react-router-dom";

import "../styles/ForgotPassword.css";


const ForgotPassword = () => {


  const [email,setEmail] = useState("");



  const handleSubmit = (e)=>{

    e.preventDefault();

    alert(
      "Password reset link sent to your email 📩"
    );

  };



  return (

    <div className="forgot-page">


      <div className="forgot-card">


        <div className="forgot-icon">
          🔐
        </div>


        <h2>
          Forgot Password?
        </h2>


        <p>
          Enter your email to reset your password.
        </p>



        <form onSubmit={handleSubmit}>


          <input

            type="email"

            placeholder="Enter your email"

            value={email}

            onChange={
              (e)=>setEmail(e.target.value)
            }

            required

          />



          <button type="submit">

            Send Reset Link

          </button>


        </form>




        <Link to="/login">

          Back to Login

        </Link>


      </div>



    </div>

  );

};


export default ForgotPassword;