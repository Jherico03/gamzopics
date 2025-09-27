const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// MySQL connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "jherico",
  database: "gamzo_db"
});

db.connect(err => {
  if (err) throw err;
  console.log("MySQL connected!");
});

// API - Register User
app.post("/register", (req, res) => {
  const { username, email, password } = req.body;
  const sql = "INSERT INTO users (username, email, password) VALUES (?, ?, ?)";
  db.query(sql, [username, email, password], (err, result) => {
    if (err) {
      if (err.code === 'ER_DUP_ENTRY') {
        return res.json({ message: "User already exists" });
      }
      return res.json({ message: "Database error", error: err });
    }
    res.json({ message: "User registered successfully" });
  });
});

// API - Login User
app.post("/login", (req, res) => {
  const { username, password } = req.body;
  const sql = "SELECT * FROM users WHERE username = ? AND password = ?";
  db.query(sql, [username, password], (err, results) => {
    if (err) return res.json({ message: "Database error" });
    if (results.length > 0) {
      // Send the user data (including username and user ID) back
      const user = results[0];
      res.json({
        message: "Login successful",
        user: { id: user.id, username: user.username }  // Include user ID here
      });
    } else {
      res.json({ message: "Invalid username or password" });
    }
  });
});


const PORT = 3000; // you used 3306 in fetch, so we'll keep it
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

// API - Get All Users
app.get("/getUsers", (req, res) => {
  const sql = "SELECT id, email, username, balance FROM users";  // Make sure this query is correct
  db.query(sql, (err, results) => {
    if (err) {
      console.error("Database query error:", err);  // Log the error for debugging
      return res.status(500).json({ message: "Database error", error: err });
    }
    console.log("User data fetched successfully", results);  // Log the results to check if the query is working
    res.json({ users: results });  // Send the list of users
  });
});




