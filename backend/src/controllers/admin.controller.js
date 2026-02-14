const db = require("../config/db");
const { success, error } = require("../utils/response");

exports.getAllStudents = (req, res) => {
  const sql = `
    SELECT 
      s.student_id,
      s.student_name,
      s.email,
      s.mobile,
      c.college_name,
      e.event_name,
      s.registered_at
    FROM students s
    JOIN colleges c ON s.college_id = c.college_id
    JOIN events e ON s.event_id = e.event_id
    ORDER BY s.registered_at DESC
  `;

  db.query(sql, (err, rows) => {
    if (err) return error(res, "Failed to fetch students", 500);
    success(res, "Student list fetched", rows);
  });
};

exports.deleteStudent = (req, res) => {
  const { id } = req.params;

  db.query(
    "DELETE FROM students WHERE student_id = ?",
    [id],
    (err) => {
      if (err) return error(res, "Delete failed", 500);
      success(res, "Student deleted successfully");
    }
  );
};
