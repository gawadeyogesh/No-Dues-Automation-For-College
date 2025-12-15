// src/App.jsx
import React, { useState } from "react";
import LoginPage from "./components/LoginPage";
import StudentDashboard from "./components/StudentDashboard";
import AdminDashboard from "./components/AdminDashboard";
import Footer from "./components/Footer";
import Header from "./components/Header";

// Helper to clear tokens for a given role
const doLogout = (role) => {
  if (!role) return;
  sessionStorage.removeItem(`${role}_token`);
  localStorage.removeItem(`${role}_token`);
};

function App() {
  const [userType, setUserType] = useState(null);

  const handleLogin = (type) => {
    setUserType(type);
  };

  // Clears tokens and userType to return to login
  const handleLogout = () => {
    doLogout(userType); // remove the correct token
    setUserType(null);
  };

  let content;
  if (userType === "student") {
    content = <StudentDashboard onLogout={handleLogout} />;
  } else if (userType === "admin") {
    content = <AdminDashboard onLogout={handleLogout} />;
  } else {
    content = <LoginPage onLogin={handleLogin} />;
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <div className="flex-grow">{content}</div>
      <Footer />
    </div>
  );
}

export default App;
