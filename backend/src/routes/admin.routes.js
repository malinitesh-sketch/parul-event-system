const express = require("express");
const router = express.Router();
const adminController = require("../controllers/admin.controller");

router.get("/students", adminController.getAllStudents);
router.delete("/student/:id", adminController.deleteStudent);

module.exports = router;
