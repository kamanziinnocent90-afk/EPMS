const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// SINGLE DATABASE CONNECTION
const conn = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "epms",
});

// CHECK CONNECTION
conn.connect((err) => {
  if (err) {
    console.log("Database connection failed");
    return;
  }
  console.log("Connected to database");
});

// ================= LOGIN =================
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  conn.query(
    "SELECT * FROM admin WHERE username=? AND password=?",
    [username, password],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });

      if (result.length > 0) {
        return res.json({ message: "login successful" });
      } else {
        return res.status(401).json({ message: "invalid credentials" });
      }
    }
  );
});

// ================= SALARY =================
// CREATE
app.post("/salary", (req, res) => {
  const { gross_salary, total_deduction, net_salary, month } = req.body;

  conn.query(
    "INSERT INTO salary (gross_salary,total_deduction,net_salary,month) VALUES (?,?,?,?)",
    [gross_salary, total_deduction, net_salary, month],
    (err) => {
      if (err) {
        console.log(err);
        return res.status(500).json({ error: err.message });
      }

      return res.json({ message: "salary inserted" });
    }
  );
});

// READ ALL
app.get("/salary", (req, res) => {
  conn.query("SELECT * FROM salary", (err, result) => {
    if (err) return res.status(500).json({ error: err.message });

    return res.json(result);
  });
});
// server.js (Express backend)
// Add this endpoint to fetch all salary records

app.get("/report", (req, res) => {
  const sql = "SELECT * FROM salary";

  conn.query(sql, (err, result) => {
    if (err) {
      console.log(err);
      return res.status(500).json({
        message: "Failed to fetch salary report",
      });
    }

    res.json(result);
  });
});
// UPDATE
app.put("/salary/:id", (req, res) => {
  const { id } = req.params;
  const { gross_salary, total_deduction, net_salary, month } = req.body;

  conn.query(
    "UPDATE salary SET gross_salary=?, total_deduction=?, net_salary=?, month=? WHERE id=?",
    [gross_salary, total_deduction, net_salary, month, id],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });

      return res.json({ message: "updated successfully" });
    }
  );
});

// DELETE
app.delete("/salary/:id", (req, res) => {
  const { id } = req.params;

  conn.query("DELETE FROM salary WHERE id=?", [id], (err) => {
    if (err) return res.status(500).json({ error: err.message });

    return res.json({ message: "deleted successfully" });
  });
});

// ================= EMPLOYEE =================
app.post("/employee", (req, res) => {
  const {
    employee_number,
    fname,
    lname,
    address,
    position,
    telephone,
    gender,
    hireddate,
  } = req.body;

  conn.query(
    `INSERT INTO employee 
    (employee_number,fname,lname,address,position,telephone,gender,hireddate)
    VALUES (?,?,?,?,?,?,?,?)`,
    [
      employee_number,
      fname,
      lname,
      address,
      position,
      telephone,
      gender,
      hireddate,
    ],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });

      return res.json({ message: "employee inserted" });
    }
  );
});

// ================= DEPARTMENT =================
app.post("/department", (req, res) => {
  const { department_code, department_name, gross_salary } = req.body;

  conn.query(
    "INSERT INTO department (department_code,department_name,gross_salary) VALUES (?,?,?)",
    [department_code, department_name, gross_salary],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });

      return res.json({ message: "department inserted" });
    }
  );
});

// START SERVER
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});