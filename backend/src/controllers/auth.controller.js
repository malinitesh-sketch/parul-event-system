const db = require("../config/db");

/* REGISTER */
exports.register = (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.json({ success: false, message: "All fields required" });
  }

  const sql =
    "INSERT INTO users (name, email, password) VALUES (?, ?, ?)";

  db.query(sql, [name, email, password], (err) => {
    if (err) {
      if (err.code === "ER_DUP_ENTRY") {
        return res.json({
          success: false,
          message: "User already registered. Please login."
        });
      }
      return res.json({ success: false, message: "Database error" });
    }

    res.json({ success: true, message: "Registration successful" });
  });
};

/* LOGIN */
exports.login = (req, res) => {
  const { email, password } = req.body;

  const sql =
    "SELECT * FROM users WHERE email = ? AND password = ?";

  db.query(sql, [email, password], (err, rows) => {
    if (err) return res.json({ success: false });

    if (rows.length === 0) {
      return res.json({
        success: false,
        message: "Invalid email or password"
      });
    }

    res.json({
      success: true,
      user: {
        id: rows[0].user_id,
        name: rows[0].name,
        email: rows[0].email
      }
    });
  });
};
