const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",          // XAMPP default blank
  database: "parul_event_system"
});

db.connect(err => {
  if (err) {
    console.log("❌ DB Connection Failed:", err.message);
    return;
  }
  console.log("✅ MySQL Connected");
});

module.exports = db;
``