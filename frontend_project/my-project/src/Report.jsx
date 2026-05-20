// Report.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Report() {
  const [salaryData, setSalaryData] = useState([]);

  // Fetch salary data when the page loads
  useEffect(() => {
    fetchSalaryData();
  }, []);

  const fetchSalaryData = async () => {
    try {
      const response = await axios.get("http://localhost:5000/report");
      setSalaryData(response.data);
    } catch (error) {
      console.error("Error fetching salary data:", error);
      alert("Failed to load salary report.");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Salary Report</h1>

      <table border="1" cellPadding="10" style={{ borderCollapse: "collapse", width: "100%" }}>
        <thead>
          <tr>
            <th>Gross Salary</th>
            <th>Total Deduction</th>
            <th>Net Salary</th>
            <th>Month</th>
          </tr>
        </thead>
        <tbody>
          {salaryData.length > 0 ? (
            salaryData.map((item) => (
              <tr key={item.salary_id}>
                <td>{item.gross_salary}</td>
                <td>{item.total_deduction}</td>
                <td>{item.net_salary}</td>
                <td>{item.month}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" style={{ textAlign: "center" }}>
                No salary data found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}