router.get("/", (req, res) => {
  db.query("SELECT * FROM courses", (err, rows) => {
    if (err) return res.status(500).json({ success:false });
    res.json({ success:true, data: rows });
  });
});
