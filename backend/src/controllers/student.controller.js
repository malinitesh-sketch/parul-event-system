const db = require("../config/db");
const { success, error } = require("../utils/response");

exports.registerStudent = (req, res) => {
  const { student_name, email, mobile, college_id, event_id } = req.body;

  if (!student_name || !email || !mobile) {
    return error(res, "All fields are required", 422);
  }

  const sql = `
    INSERT INTO students 
    (student_name, email, mobile, college_id, event_id)
    VALUES (?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [student_name, email, mobile, college_id, event_id],
    (err, result) => {
      if (err) {
        if (err.code === "ER_DUP_ENTRY") {
          return error(res, "Email already registered", 409);
        }
        return error(res, "Database error", 500);
      }

      success(res, "Registration successful", {
        student_id: result.insertId
      });
    }
  );
};
