const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Dummy courses
const courses = [
  { id: 1, title: "Web Development Bootcamp", description: "Learn HTML, CSS, JS and React" },
  { id: 2, title: "Python Programming", description: "Learn Python from basics to advanced" },
  { id: 3, title: "Data Science", description: "Learn data analysis and machine learning" }
];

// Routes
app.get('/', (req, res) => {
  res.send("Eduversity API running...");
});

app.get('/api/courses', (req, res) => {
  res.json(courses);
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
