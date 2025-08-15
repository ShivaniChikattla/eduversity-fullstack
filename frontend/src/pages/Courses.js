import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Courses() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/courses")
      .then(res => setCourses(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div>
      <h1>Available Courses</h1>
      <div style={styles.grid}>
        {courses.map(course => (
          <div key={course.id} style={styles.card}>
            <h2>{course.title}</h2>
            <p>{course.description}</p>
            <button style={styles.btn}>Enroll Now</button>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "20px",
    marginTop: "20px"
  },
  card: {
    border: "1px solid #ccc",
    padding: "15px",
    borderRadius: "8px",
    background: "#f8f9fa",
    boxShadow: "0px 2px 6px rgba(0,0,0,0.1)"
  },
  btn: {
    marginTop: "10px",
    padding: "8px 12px",
    background: "#27ae60",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer"
  }
};
