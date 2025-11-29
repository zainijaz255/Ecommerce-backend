const express = require("express")
require('./config/db')
const authRoutes = require('./routes/authRoutes');
require("dotenv").config(); 
const cors = require('cors'); 
const app = express()

app.use(cors()); // Frontend connect karne ke liye
app.use(express.json()) // JSON data read karne ke liye
app.use(express.urlencoded({ extended: true }))  // Form data read karne ke liye request ka body mein

// Routes
app.use('/api/auth', authRoutes);

const PORT = process.env.port || 5000;
app.listen(PORT, (e) => {
    console.log("Server is running on port 8000")
})