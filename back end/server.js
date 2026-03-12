const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const bankRoutes = require("./routes/bankRoutes");

const app = express();

app.use(cors());
app.use(express.json());


// MongoDB Connection (PUT THIS HERE)
mongoose.connect("mongodb://127.0.0.1:27017/bankDB")
.then(() => {
  console.log("MongoDB Connected Successfully");
})
.catch((err) => {
  console.log("Database Error:", err);
});


// Routes
app.use("/api/auth", authRoutes);
app.use("/api/bank", bankRoutes);


// Test route
app.get("/", (req, res) => {
  res.send("Banking API Running");
});


// Server start
const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});