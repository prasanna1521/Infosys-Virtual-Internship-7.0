import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const [isAuthenticated, setIsAuthenticated] =
    useState(false);

  useEffect(() => {
    const currentUser = JSON.parse(
      localStorage.getItem("currentUser")
    );

    if (currentUser) {
      setUser(currentUser);
      setIsAuthenticated(true);
    }
  }, []);

  const login = (userData) => {
    localStorage.setItem(
      "currentUser",
      JSON.stringify(userData)
    );

    localStorage.setItem(
      "username",
      userData.name
    );

    setUser(userData);

    setIsAuthenticated(true);
  };

  const logout = () => {
    localStorage.removeItem("currentUser");

    setUser(null);

    setIsAuthenticated(false);
  };

  const register = (userData) => {
    const users =
      JSON.parse(localStorage.getItem("users")) || [];

    const exists = users.find(
      (u) => u.email === userData.email
    );

    if (exists) {
      return {
        success: false,
        message: "User already exists",
      };
    }

    users.push(userData);

    localStorage.setItem(
      "users",
      JSON.stringify(users)
    );

    return {
      success: true,
      message: "Registration Successful",
    };
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        login,
        logout,
        register,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}