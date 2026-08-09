// src/services/authService.js

// Register User
export function registerUser(user) {

  const users =
    JSON.parse(localStorage.getItem("users")) || [];

  const exists = users.find(
    (u) => u.email === user.email
  );

  if (exists) {

    return {
      success: false,
      message: "User already exists",
    };

  }

  users.push(user);

  localStorage.setItem(
    "users",
    JSON.stringify(users)
  );

  return {
    success: true,
    message: "Registration Successful",
  };

}

// Login User
export function loginUser(email, password) {

  const users =
    JSON.parse(localStorage.getItem("users")) || [];

  const user = users.find(
    (u) =>
      u.email === email &&
      u.password === password
  );

  if (!user) {

    return {
      success: false,
      message: "Invalid Email or Password",
    };

  }

  localStorage.setItem(
    "currentUser",
    JSON.stringify(user)
  );

  localStorage.setItem(
    "username",
    user.name
  );

  return {

    success: true,

    user,

  };

}

// Logout
export function logoutUser() {

  localStorage.removeItem("currentUser");

}

// Get Current User
export function getCurrentUser() {

  return JSON.parse(

    localStorage.getItem("currentUser")

  );

}

// Is Logged In
export function isAuthenticated() {

  return !!localStorage.getItem(

    "currentUser"

  );

}