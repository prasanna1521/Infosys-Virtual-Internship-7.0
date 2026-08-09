import React, { useEffect, useState } from "react";
import "../styles/Profile.css";

function Profile() {
  // ============================================================
  // CURRENT USER
  // ============================================================

  const currentUser =
    localStorage.getItem("currentUser") || "User";

  const users =
    JSON.parse(localStorage.getItem("users")) || {};

  const existingUser =
    users[currentUser] || {};

  // ============================================================
  // PROFILE STATE
  // ============================================================

  const [isEditing, setIsEditing] =
    useState(false);

  const [name, setName] =
    useState(
      existingUser.name ||
      currentUser ||
      "User"
    );

  const [email, setEmail] =
    useState(
      existingUser.email ||
      ""
    );

  const [phone, setPhone] =
    useState(
      existingUser.phone ||
      ""
    );

  const [college, setCollege] =
    useState(
      existingUser.college ||
      ""
    );

  const [course, setCourse] =
    useState(
      existingUser.course ||
      "B.Tech Computer Science"
    );

  const [location, setLocation] =
    useState(
      existingUser.location ||
      ""
    );

  const [bio, setBio] =
    useState(
      existingUser.bio ||
      "Learning English and improving my communication skills with VoiceLearn AI."
    );

  const [profileImage, setProfileImage] =
    useState(
      existingUser.profileImage ||
      ""
    );

  // ============================================================
  // LEARNING DATA
  // ============================================================

  const completedLessons =
    existingUser.completedSpeakingLessons ||
    [];

  const xp =
    Number(existingUser.xp) || 0;

  const coins =
    Number(existingUser.coins) || 0;

  const streak =
    Number(existingUser.streak) || 0;

  const pronunciationScore =
    Number(
      existingUser.pronunciationScore
    ) || 0;

  // ============================================================
  // ACHIEVEMENTS
  // ============================================================

  const achievements = [
    {
      icon: "🎯",
      title: "First Lesson",
      earned:
        completedLessons.length >= 1
    },
    {
      icon: "📚",
      title: "10 Lessons",
      earned:
        completedLessons.length >= 10
    },
    {
      icon: "🔥",
      title: "7-Day Streak",
      earned:
        streak >= 7
    },
    {
      icon: "⭐",
      title: "Pronunciation Star",
      earned:
        pronunciationScore >= 95
    }
  ];

  // ============================================================
  // BADGES
  // ============================================================

  const badges = [
    {
      icon: "🥉",
      title: "Bronze Learner",
      earned:
        completedLessons.length >= 1
    },
    {
      icon: "🥈",
      title: "Silver Speaker",
      earned:
        completedLessons.length >= 10
    },
    {
      icon: "🥇",
      title: "Gold Master",
      earned:
        completedLessons.length >= 20
    },
    {
      icon: "⭐",
      title: "Pronunciation Star",
      earned:
        pronunciationScore >= 95
    }
  ];

  // ============================================================
  // PROFILE COMPLETION
  // ============================================================

  const profileFields = [
    name,
    email,
    phone,
    college,
    course,
    location
  ];

  const completedProfileFields =
    profileFields.filter(
      (field) =>
        field &&
        field.trim() !== ""
    ).length;

  const profileCompletion =
    Math.round(
      (completedProfileFields /
        profileFields.length) *
        100
    );

  // ============================================================
  // HANDLE IMAGE
  // ============================================================

  const handleImageChange = (event) => {

    const file =
      event.target.files[0];

    if (!file) return;

    const reader =
      new FileReader();

    reader.onload = () => {
      setProfileImage(
        reader.result
      );
    };

    reader.readAsDataURL(file);
  };

  // ============================================================
  // SAVE PROFILE
  // ============================================================

    // ============================================================
  // SAVE PROFILE
  // ============================================================

  const saveProfile = () => {

    try {

        // =====================================================
        // GET USERS
        // =====================================================

        const currentUsers =
            JSON.parse(
                localStorage.getItem("users")
            ) || {};


        // =====================================================
        // GET EXISTING USER
        // =====================================================

        const oldUser =
            currentUsers[currentUser] || {};


        // =====================================================
        // CREATE UPDATED USER
        // =====================================================

        const updatedUser = {

            ...oldUser,

            name: name,

            email: email,

            phone: phone,

            college: college,

            course: course,

            location: location,

            bio: bio,

            profileImage: profileImage,


            // -------------------------------------------------
            // KEEP LEARNING DATA
            // -------------------------------------------------

            completedSpeakingLessons:
                oldUser.completedSpeakingLessons || [],

            xp:
                Number(oldUser.xp) || 0,

            coins:
                Number(oldUser.coins) || 0,

            streak:
                Number(oldUser.streak) || 0,

            pronunciationScore:
                Number(oldUser.pronunciationScore) || 0

        };


        // =====================================================
        // SAVE USER
        // =====================================================

        currentUsers[currentUser] =
            updatedUser;


        localStorage.setItem(
            "users",
            JSON.stringify(currentUsers)
        );


        // =====================================================
        // KEEP PROFILE NAME IN SYNC
        // =====================================================

        localStorage.setItem(
            "profileName",
            name
        );


        // =====================================================
        // KEEP voicelearnUser IN SYNC
        // =====================================================

        const voicelearnUser =
            JSON.parse(
                localStorage.getItem(
                    "voicelearnUser"
                )
            ) || {};


        localStorage.setItem(
            "voicelearnUser",
            JSON.stringify({
                ...voicelearnUser,
                name: name
            })
        );


        // =====================================================
        // KEEP userProgress IN SYNC
        // =====================================================

        const existingProgress =
            JSON.parse(
                localStorage.getItem(
                    "userProgress"
                )
            ) || {};


        const updatedProgress = {

            ...existingProgress,

            streak:
                Number(updatedUser.streak) || 0,

            xp:
                Number(updatedUser.xp) || 0,

            coins:
                Number(updatedUser.coins) || 0,

            lessons:
                updatedUser
                    .completedSpeakingLessons
                    .length,

            aiScore:
                Number(
                    updatedUser.pronunciationScore
                ) || 0

        };


        localStorage.setItem(
            "userProgress",
            JSON.stringify(
                updatedProgress
            )
        );


        // =====================================================
        // TELL NAVBAR + OTHER COMPONENTS
        // =====================================================

        window.dispatchEvent(
            new Event("profileUpdated")
        );


        window.dispatchEvent(
            new Event("progressUpdated")
        );


        // =====================================================
        // EXIT EDIT MODE
        // =====================================================

        setIsEditing(false);


        alert(
            "Profile updated successfully! ✅"
        );

    } catch (error) {

        console.error(
            "Profile save error:",
            error
        );

        alert(
            "Unable to save profile."
        );

    }
};

  // ============================================================
  // CANCEL EDIT
  // ============================================================

  const cancelEdit = () => {

    setName(
      existingUser.name ||
      currentUser ||
      "User"
    );

    setEmail(
      existingUser.email ||
      ""
    );

    setPhone(
      existingUser.phone ||
      ""
    );

    setCollege(
      existingUser.college ||
      ""
    );

    setCourse(
      existingUser.course ||
      "B.Tech Computer Science"
    );

    setLocation(
      existingUser.location ||
      ""
    );

    setBio(
      existingUser.bio ||
      "Learning English and improving my communication skills with VoiceLearn AI."
    );

    setProfileImage(
      existingUser.profileImage ||
      ""
    );

    setIsEditing(false);
  };

  // ============================================================
  // DISPLAY INITIAL
  // ============================================================

  const profileInitial =
    name
      ? name.charAt(0).toUpperCase()
      : "U";

  // ============================================================
  // RENDER
  // ============================================================

  return (
    <div className="profile-page">

      {/* ======================================================
          PROFILE HEADER
      ====================================================== */}

      <section className="profile-header">

        <div className="profile-cover"></div>

        <div className="profile-header-content">

          <div className="profile-photo-area">

            <div className="profile-photo">

              {profileImage ? (

                <img
                  src={profileImage}
                  alt="Profile"
                />

              ) : (

                <span>
                  {profileInitial}
                </span>

              )}

            </div>

            {isEditing && (

              <label className="photo-upload">

                📷

                <input
                  type="file"
                  accept="image/*"
                  onChange={
                    handleImageChange
                  }
                />

              </label>

            )}

          </div>

          <div className="profile-heading">

            <h1>
              {name}
            </h1>

            <p>
              {course}
            </p>

            <span className="profile-member">
              🎓 VoiceLearn AI Learner
            </span>

          </div>

          <div className="profile-actions">

            {!isEditing ? (

              <button
                className="edit-profile-btn"
                onClick={() =>
                  setIsEditing(true)
                }
              >
                ✏️ Edit Profile
              </button>

            ) : (

              <div className="edit-actions">

                <button
                  className="cancel-btn"
                  onClick={
                    cancelEdit
                  }
                >
                  Cancel
                </button>

                <button
                  className="save-profile-btn"
                  onClick={
                    saveProfile
                  }
                >
                  💾 Save Profile
                </button>

              </div>

            )}

          </div>

        </div>

      </section>

      {/* ======================================================
          PROFILE COMPLETION
      ====================================================== */}

      <section className="profile-completion">

        <div>

          <div className="completion-title">
            <span>
              Profile Completion
            </span>

            <strong>
              {profileCompletion}%
            </strong>
          </div>

          <div className="completion-bar">

            <div
              className="completion-fill"
              style={{
                width:
                  `${profileCompletion}%`
              }}
            />

          </div>

        </div>

        <p>
          Complete your profile to make
          your VoiceLearn AI experience better.
        </p>

      </section>

      {/* ======================================================
          MAIN CONTENT
      ====================================================== */}

      <div className="profile-layout">

        {/* ====================================================
            PERSONAL INFORMATION
        ==================================================== */}

        <section className="profile-card personal-card">

          <div className="card-heading">

            <div className="card-heading-icon">
              👤
            </div>

            <div>
              <h2>
                Personal Information
              </h2>

              <p>
                Your personal and academic details
              </p>
            </div>

          </div>

          <div className="personal-grid">

            <div className="profile-field">

              <label>
                Full Name
              </label>

              {isEditing ? (

                <input
                  type="text"
                  value={name}
                  onChange={(e) =>
                    setName(
                      e.target.value
                    )
                  }
                  placeholder="Enter your name"
                />

              ) : (

                <div className="field-value">
                  👤 {name || "Not added"}
                </div>

              )}

            </div>

            <div className="profile-field">

              <label>
                Email Address
              </label>

              {isEditing ? (

                <input
                  type="email"
                  value={email}
                  onChange={(e) =>
                    setEmail(
                      e.target.value
                    )
                  }
                  placeholder="Enter your email"
                />

              ) : (

                <div className="field-value">
                  📧 {email || "Not added"}
                </div>

              )}

            </div>

            <div className="profile-field">

              <label>
                Phone Number
              </label>

              {isEditing ? (

                <input
                  type="text"
                  value={phone}
                  onChange={(e) =>
                    setPhone(
                      e.target.value
                    )
                  }
                  placeholder="Enter phone number"
                />

              ) : (

                <div className="field-value">
                  📱 {phone || "Not added"}
                </div>

              )}

            </div>

            <div className="profile-field">

              <label>
                Location
              </label>

              {isEditing ? (

                <input
                  type="text"
                  value={location}
                  onChange={(e) =>
                    setLocation(
                      e.target.value
                    )
                  }
                  placeholder="Enter location"
                />

              ) : (

                <div className="field-value">
                  📍 {location || "Not added"}
                </div>

              )}

            </div>

            <div className="profile-field">

              <label>
                College
              </label>

              {isEditing ? (

                <input
                  type="text"
                  value={college}
                  onChange={(e) =>
                    setCollege(
                      e.target.value
                    )
                  }
                  placeholder="Enter college name"
                />

              ) : (

                <div className="field-value">
                  🏫 {college || "Not added"}
                </div>

              )}

            </div>

            <div className="profile-field">

              <label>
                Course
              </label>

              {isEditing ? (

                <input
                  type="text"
                  value={course}
                  onChange={(e) =>
                    setCourse(
                      e.target.value
                    )
                  }
                  placeholder="Enter course"
                />

              ) : (

                <div className="field-value">
                  🎓 {course || "Not added"}
                </div>

              )}

            </div>

          </div>

          <div className="bio-field">

            <label>
              About Me
            </label>

            {isEditing ? (

              <textarea
                value={bio}
                onChange={(e) =>
                  setBio(
                    e.target.value
                  )
                }
                rows="4"
                placeholder="Tell something about yourself"
              />

            ) : (

              <p>
                {bio ||
                  "No bio added yet."}
              </p>

            )}

          </div>

        </section>

        {/* ====================================================
            LEARNING STATS
        ==================================================== */}

        <section className="profile-card">

          <div className="card-heading">

            <div className="card-heading-icon">
              📊
            </div>

            <div>
              <h2>
                Learning Progress
              </h2>

              <p>
                Your VoiceLearn AI journey
              </p>
            </div>

          </div>

          <div className="learning-stats">

            <div className="learning-stat">
              <div className="learning-stat-icon xp-icon">
                ⭐
              </div>

              <div>
                <span>
                  Total XP
                </span>

                <strong>
                  {xp}
                </strong>
              </div>
            </div>

            <div className="learning-stat">
              <div className="learning-stat-icon coin-icon">
                🪙
              </div>

              <div>
                <span>
                  Coins
                </span>

                <strong>
                  {coins}
                </strong>
              </div>
            </div>

            <div className="learning-stat">
              <div className="learning-stat-icon lesson-icon">
                📚
              </div>

              <div>
                <span>
                  Lessons Completed
                </span>

                <strong>
                  {completedLessons.length}
                </strong>
              </div>
            </div>

            <div className="learning-stat">
              <div className="learning-stat-icon streak-icon">
                🔥
              </div>

              <div>
                <span>
                  Learning Streak
                </span>

                <strong>
                  {streak} Days
                </strong>
              </div>
            </div>

          </div>

        </section>

      </div>

      {/* ======================================================
          SKILLS
      ====================================================== */}

      <section className="profile-card skills-section">

        <div className="card-heading">

          <div className="card-heading-icon">
            💻
          </div>

          <div>
            <h2>
              Skills
            </h2>

            <p>
              Skills you are developing
            </p>
          </div>

        </div>

        <div className="skills-list">

          <span>
            🗣 Communication
          </span>

          <span>
            🎤 Speaking
          </span>

          <span>
            📖 English
          </span>

          <span>
            🌊 Fluency
          </span>

          <span>
            🔊 Pronunciation
          </span>

          <span>
            💪 Confidence
          </span>

          <span>
            🧠 Problem Solving
          </span>

          <span>
            💻 Programming
          </span>

        </div>

      </section>

      {/* ======================================================
          ACHIEVEMENTS + BADGES
      ====================================================== */}

      <div className="profile-layout">

        {/* ACHIEVEMENTS */}

        <section className="profile-card">

          <div className="card-heading">

            <div className="card-heading-icon">
              🏆
            </div>

            <div>
              <h2>
                Achievements
              </h2>

              <p>
                Milestones you have reached
              </p>
            </div>

          </div>

          <div className="profile-achievements">

            {achievements.map(
              (achievement, index) => (

                <div
                  key={index}
                  className={
                    `profile-achievement ${
                      achievement.earned
                        ? "earned"
                        : "locked"
                    }`
                  }
                >

                  <div className="achievement-icon">
                    {achievement.earned
                      ? achievement.icon
                      : "🔒"}
                  </div>

                  <div>
                    <h3>
                      {achievement.title}
                    </h3>

                    <span>
                      {achievement.earned
                        ? "✓ Completed"
                        : "Not completed yet"}
                    </span>
                  </div>

                </div>

              )
            )}

          </div>

        </section>

        {/* BADGES */}

        <section className="profile-card">

          <div className="card-heading">

            <div className="card-heading-icon">
              🏅
            </div>

            <div>
              <h2>
                Badges
              </h2>

              <p>
                Your earned learning badges
              </p>
            </div>

          </div>

          <div className="profile-badges">

            {badges.map(
              (badge, index) => (

                <div
                  key={index}
                  className={
                    `profile-badge ${
                      badge.earned
                        ? "badge-earned"
                        : "badge-locked"
                    }`
                  }
                >

                  <div className="profile-badge-icon">
                    {badge.earned
                      ? badge.icon
                      : "🔒"}
                  </div>

                  <h3>
                    {badge.title}
                  </h3>

                  <span>
                    {badge.earned
                      ? "Earned"
                      : "Locked"}
                  </span>

                </div>

              )
            )}

          </div>

        </section>

      </div>

      {/* ======================================================
          PRONUNCIATION
      ====================================================== */}

      <section className="profile-card pronunciation-section">

        <div className="card-heading">

          <div className="card-heading-icon">
            🎤
          </div>

          <div>
            <h2>
              Speaking Performance
            </h2>

            <p>
              Your latest pronunciation performance
            </p>
          </div>

        </div>

        <div className="pronunciation-content">

          <div
  className="score-circle"
  style={{
    "--score": `${pronunciationScore}%`
  }}
>

            <div>

              <strong>
                {pronunciationScore}%
              </strong>

              <span>
                Score
              </span>

            </div>

          </div>

          <div className="pronunciation-info">

            <h3>
              Pronunciation Score
            </h3>

            <p>
              Keep practicing regularly to
              improve your pronunciation,
              fluency and speaking confidence.
            </p>

            <div className="performance-bar">

              <div
                style={{
                  width:
                    `${Math.min(
                      pronunciationScore,
                      100
                    )}%`
                }}
              />

            </div>

          </div>

        </div>

      </section>

    </div>
  );
}

export default Profile;