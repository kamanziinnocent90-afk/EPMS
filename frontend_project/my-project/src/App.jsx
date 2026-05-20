// App.jsx
import React, { useState } from "react";
import Login from "./Login";
import Logout from "./Logout";
import { BrowserRouter, Routes, Route, Link, Navigate } from "react-router-dom";
import Department from "./Department";
import Employee from "./Employee";
import Salary from "./Salary";
import Report from "./Report";
import Navbar from "./Navbar"
import "./App.css";

function App() {
  // Check if user is already logged in
  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem("admin") ? true : false
  );

  // Called after successful login
  const handleLogin = () => {
    localStorage.setItem("admin", "true");
    setIsLoggedIn(true);
  };

  // Called after logout
  const handleLogout = () => {
    localStorage.removeItem("admin");
    setIsLoggedIn(false);
  };

  // Show login page if not logged in
  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <BrowserRouter>
      <div>
        {/* Navigation Menu */}
        <nav>
          <Link to="/employee">Employee</Link> {" "}
          <Link to="/department">Department</Link> {" "} 
          <Link to="/salary">Salary</Link> {" "}
          {/* Logout button directly in the menu */}
          <button onClick={handleLogout}>Logout</button>
        </nav>

        <Routes>
          <Route path="/" element={<Navigate to="/Employee" />} />
           <Route path="/employee" element={<Employee />} />
          <Route path="/department" element={<Department />} />
          <Route path="/salary" element={<Salary />} />
          {/* Optional route if you still want to keep Logout.jsx */}
          <Route path="/logout" element={<Logout />} />
          <Route path="/report" element={<Report />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;