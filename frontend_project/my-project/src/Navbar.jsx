import { Link } from "react-router-dom";

export default function Navbar() {
  const styles = {
    nav: {
      display: "flex",
      justifyContent: "center",
      gap: "20px",
      padding: "15px",
      background: "#00a8ff",
    },
    link: {
      color: "white",
      textDecoration: "none",
      fontWeight: "bold",
    },
  };

  return (
    <div style={styles.nav}>
      <Link to="/employee" style={styles.link}>Employee</Link>
      <Link to="/salary" style={styles.link}>Salary</Link>
      <Link to="/department" style={styles.link}>Department</Link>
    </div>
  );
}