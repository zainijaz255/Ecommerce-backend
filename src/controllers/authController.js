const User = require('../models/authModel');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Secret Key (Isay bad mein .env file me rakhenge, abhi ke liye hardcode kar rahe hain)
const JWT_SECRET = "supersecretkey123"; 

// --- REGISTER/SIGNUP CONTROLLER ---
exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // 1. Check karein ke user pehle se to nahi hai
    let user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ message: "User already exists" });
    }

    // 2. Password ko Hash karein (Security ke liye)
    
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // 3. New User create karein
    user = new User({
      name,
      email,
      password: hashedPassword
    });

    await user.save();

    res.status(201).json({ message: "User registered successfully" });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};

// --- LOGIN CONTROLLER ---
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. Check karein user exist karta hai ya nahi
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Invalid Credentials" });
    }

    // 2. Password match karein
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid Credentials" });
    }

    // 3. Token Generate karein (User ID isme chupayenge)
    const token = jwt.sign({ id: user._id, role: user.role }, JWT_SECRET, {
      expiresIn: '1h' // 1 ghantay baad logout ho jayega
    });
    res.cookie("token", token, { httpOnly: true , secure:true, sameSite:'none' // Frontend aur Backend alag-alag domain par hain toh ye zaroori hai
});
console.log(req.cookies.token,"my token");

    res.json({ token, user: { id: user._id, name: user.name, email: user.email } });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};