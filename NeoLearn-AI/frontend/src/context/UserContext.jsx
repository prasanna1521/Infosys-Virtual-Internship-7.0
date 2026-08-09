import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const UserContext = createContext();

export function UserProvider({ children }) {
  const [user, setUser] = useState({
    username: "",
    xp: 0,
    coins: 0,
    completedLessons: 0,
    streak: 1,
    level: "Beginner",
  });

  useEffect(() => {
    setUser({
      username:
        localStorage.getItem("username") || "Student",

      xp:
        Number(localStorage.getItem("xp")) || 0,

      coins:
        Number(localStorage.getItem("coins")) || 0,

      completedLessons:
        Number(
          localStorage.getItem("completedLessons")
        ) || 0,

      streak:
        Number(localStorage.getItem("streak")) || 1,

      level:
        localStorage.getItem("level") ||
        "Beginner",
    });
  }, []);

  const updateUser = (data) => {
    const updated = {
      ...user,
      ...data,
    };

    setUser(updated);

    Object.keys(updated).forEach((key) => {
      localStorage.setItem(
        key,
        updated[key]
      );
    });
  };

  return (
    <UserContext.Provider
      value={{
        user,
        updateUser,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  return useContext(UserContext);
}