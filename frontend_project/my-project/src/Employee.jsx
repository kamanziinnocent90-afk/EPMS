import { useState } from "react";
import axios from "axios";

export default function Employee() {
  const [form, setForm] = useState({
    fname: "",
    lname: "",
    address: "",
    position: "",
    telephone: "",
    gender: "",
    hireddate: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5000/employee", form);
      alert("Employee saved successfully");

      setForm({
        fname: "",
        lname: "",
        address: "",
        position: "",
        telephone: "",
        gender: "",
        hireddate: "",
      });
    } catch (err) {
      alert("Failed to save employee");
    }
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
      width: "420px",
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
        <h1 style={styles.title}>Employee Form</h1>

        <label style={styles.label}>First Name</label>
        <input
          style={styles.input}
          name="fname"
          value={form.fname}
          onChange={handleChange}
          placeholder="Enter First Name"
        />

        <label style={styles.label}>Last Name</label>
        <input
          style={styles.input}
          name="lname"
          value={form.lname}
          onChange={handleChange}
          placeholder="Enter Last Name"
        />

        <label style={styles.label}>Address</label>
        <input
          style={styles.input}
          name="address"
          value={form.address}
          onChange={handleChange}
          placeholder="Enter Address"
        />

        <label style={styles.label}>Position</label>
        <input
          style={styles.input}
          name="position"
          value={form.position}
          onChange={handleChange}
          placeholder="Enter Position"
        />

        <label style={styles.label}>Telephone</label>
        <input
          style={styles.input}
          name="telephone"
          value={form.telephone}
          onChange={handleChange}
          placeholder="Enter Telephone"
        />

        <label style={styles.label}>Gender</label>
        <select
          style={styles.input}
          name="gender"
          value={form.gender}
          onChange={handleChange}
        >
          <option value="">Select Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
        </select>

        <label style={styles.label}>Hired Date</label>
        <input
          style={styles.input}
          type="date"
          name="hireddate"
          value={form.hireddate}
          onChange={handleChange}
        />

        <button style={styles.button} type="submit">
          Save Employee
        </button>
      </form>
    </div>
  );
}