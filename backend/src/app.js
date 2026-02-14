require("dotenv").config();
const express = require("express");
const cors = require("cors");

const studentRoutes = require("./routes/student.routes");
const adminRoutes = require("./routes/admin.routes");
const errorHandler = require("./middlewares/error.middleware");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Parul Event Backend Running 🚀");
});

app.use("/api/students", studentRoutes);
app.use("/api/admin", adminRoutes);

app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});

const authRoutes = require("./routes/auth.routes");

app.use("/api/auth", authRoutes);
