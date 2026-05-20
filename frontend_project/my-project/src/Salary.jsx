import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Salary() {
  const [gross_salary, setGrossSalary] = useState("");
  const [total_deduction, setTotalDeduction] = useState("");
  const [net_salary, setNetSalary] = useState("");
  const [month, setMonth] = useState("");

  const navigate = useNavigate();

  // Automatically calculate Net Salary = Gross Salary - Total Deduction
  const calculateNetSalary = (gross, deduction) => {
    const grossValue = parseFloat(gross) || 0;
    const deductionValue = parseFloat(deduction) || 0;
    const result = grossValue - deductionValue;
    setNetSalary(result >= 0 ? result : 0);
  };

  // When Gross Salary changes
  const handleGrossSalaryChange = (e) => {
    const value = e.target.value;
    setGrossSalary(value);
    calculateNetSalary(value, total_deduction);
  };

  // When Total Deduction changes
  const handleDeductionChange = (e) => {
    const value = e.target.value;
    setTotalDeduction(value);
    calculateNetSalary(gross_salary, value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post("http://localhost:5000/salary", {
        gross_salary,
        total_deduction,
        net_salary,
        month,
      });

      alert(response.data.message || "Salary saved successfully!");

      // Clear form
      setGrossSalary("");
      setTotalDeduction("");
      setNetSalary("");
      setMonth("");

      // Move to report page
      navigate("/report");
    } catch (error) {
      alert("Failed to save salary data.");
      console.error(error);
    }
  };

  return (
    <div className="form-container">
      <h2>Salary Form</h2>

      <form onSubmit={handleSubmit}>
        {/* Gross Salary */}
        <label>Gross Salary</label>
        <input
          type="number"
          placeholder="Enter Gross Salary"
          value={gross_salary}
          onChange={handleGrossSalaryChange}
          required
        />

        {/* Total Deduction */}
        <label>Total Deduction</label>
        <input
          type="number"
          placeholder="Enter Total Deduction"
          value={total_deduction}
          onChange={handleDeductionChange}
          required
        />

        {/* Net Salary (Automatic) */}
        <label>Net Salary</label>
        <input
          type="number"
          value={net_salary}
          readOnly
        />

        {/* Month */}
        <label>Month</label>
        <select
          value={month}
          onChange={(e) => setMonth(e.target.value)}
          required
        >
          <option value="">Select Month</option>
          <option value="January">January</option>
          <option value="February">February</option>
          <option value="March">March</option>
          <option value="April">April</option>
          <option value="May">May</option>
          <option value="June">June</option>
          <option value="July">July</option>
          <option value="August">August</option>
          <option value="September">September</option>
          <option value="October">October</option>
          <option value="November">November</option>
          <option value="December">December</option>
        </select>

        {/* Submit Button */}
        <button type="submit">Save Salary</button>
      </form>
    </div>
  );
}