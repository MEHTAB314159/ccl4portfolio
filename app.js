const express = require("express");
const path = require("path");

const app = express();

// Serve static files
app.use(express.static("public"));

// Routes
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "pages", "index.html"));
});

app.get("/skills", (req, res) => {
  res.sendFile(path.join(__dirname, "pages", "my_skills.html"));
});

// Use environment port (IMPORTANT for AWS)
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
