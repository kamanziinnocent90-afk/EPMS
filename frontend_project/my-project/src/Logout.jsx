import React from "react";
import { useNavigate } from "react-router-dom";

export default function Logout() {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Remove the saved login information
    localStorage.removeItem("admin");

    // Redirect to login page
    navigate("/login");
  };

  return (
    <center>
      <button onClick={handleLogout}>Logout</button>
    </center>
  );
}