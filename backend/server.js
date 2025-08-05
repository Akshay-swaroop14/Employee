
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// Middleware
app.use(express.json()); // Enables JSON parsing
app.use(cors()); // Enables CORS for frontend access

// MongoDB Connection
const connectDB = async () => {
  try {
    await mongoose.connect("mongodb://localhost:27017/abc", {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("✅ MongoDB Connected Successfully");
  } catch (err) {
    console.error("❌ MongoDB Connection Error:", err);
  }
};

// Call the connection function
connectDB();

// Sample API Route
app.get("/", (req, res) => {
  res.send("API is running...");
});

// Start the Express Server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});

const UserSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  gender: String,
  contact:Number
});

const User = mongoose.model("User", UserSchema);

app.post("/register", async (req, res) => {
  console.log('api hitting == ', req.body);
  
  const { name, email, password, gender, contact } = req.body;

  try {
    const userExists = await User.findOne({ email });
    
    if (userExists) {
      return res.json({ success: false, message: "User Already Exixts" });
    } 

    let user = await User.create({ name, email, password, gender, contact })

    return res.status(201).json({ data: user, success: true, message: "User Registered Successfully" });
    
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
});


// Login API (POST request)
app.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email, password });
    console.log('user == ', user);
    
    if (user) {
      res.json({ success: true, message: "Login successful!" });
    } else {
      res.status(401).json({ success: false, message: "Invalid credentials" });
    }
  } catch (error) {
    console.log('error == ', error);
    
    res.status(500).json({ success: false, message: "Server error" });
  }
});