import React, { useState } from "react";

export default function Department() {
  const [department, setDepartment] = useState({
    department_code: "",
    department_name: "",
    gross_salary: "",
  });

  const handleChange = (e) => {
    setDepartment({
      ...department,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(department);
  };

  const styles = {
    container: {
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      minHeight: "100vh",
      background: "#f4f6fa",
    },
    card: {
      width: "380px",
      background: "#fff",
      padding: "25px",
      borderRadius: "12px",
      boxShadow: "0 0 20px rgba(0,0,0,0.1)",
      display: "flex",
      flexDirection: "column",
    },
    title: {
      textAlign: "center",
      marginBottom: "20px",
    },
    label: {
      marginTop: "10px",
      marginBottom: "5px",
      fontWeight: "500",
    },
    input: {
      padding: "10px",
      borderRadius: "8px",
      border: "1px solid #ccc",
      outline: "none",
    },
    button: {
      marginTop: "20px",
      padding: "12px",
      background: "#00a8ff",
      color: "white",
      border: "none",
      borderRadius: "8px",
      cursor: "pointer",
    },
  };

  return (
    <div style={styles.container}>
      <form style={styles.card} onSubmit={handleSubmit}>
        <h1 style={styles.title}>Department Form</h1>

        <label style={styles.label}>Department Code</label>
        <input
          style={styles.input}
          name="department_code"
          onChange={handleChange}
        />

        <label style={styles.label}>Department Name</label>
        <input
          style={styles.input}
          name="department_name"
          onChange={handleChange}
        />

        <label style={styles.label}>Gross Salary</label>
        <input
          style={styles.input}
          name="gross_salary"
          onChange={handleChange}
        />

        <button style={styles.button} type="submit">
          Submit
        </button>
      </form>
    </div>
  );
}