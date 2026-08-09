import React from "react";
import "../styles/Profile.css";

function Profile() {

  const name =
    localStorage.getItem("studentName") || "Learner";

  const language =
    localStorage.getItem("language") || "English";

  const report =
    JSON.parse(localStorage.getItem("skillReport"));

  const quiz =
    localStorage.getItem("quizScore") || 0;

  return (

    <div className="profile-page">

      <div className="profile-card">

        <img
          src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
          alt="Profile"
        />

        <h1>{name}</h1>

        <p><strong>Language :</strong> {language}</p>

        <p><strong>Reading :</strong> {report?.reading || 0}%</p>

        <p><strong>Writing :</strong> {report?.writing || 0}%</p>

        <p><strong>Comprehension :</strong> {report?.comprehension || 0}%</p>

        <p><strong>Quiz Score :</strong> {quiz}%</p>

      </div>

    </div>

  );

}

export default Profile;