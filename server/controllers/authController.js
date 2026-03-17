const db = require("../config/db");
const bcrypt = require("bcryptjs");

const registerUser = async (req, res) => {
  try {
    const {
      full_name,
      email,
      password,
      phone,
      branch,
      cgpa,
      graduation_year,
    } = req.body;

    // Check if files are uploaded
    if (!req.files.profileImage || !req.files.resumeFile) {
      return res.status(400).json({ error: "Profile image & resume required" });
    }

    // Check if user exists
    db.query("SELECT * FROM User WHERE email = ?", [email], async (err, result) => {
      if (err) return res.status(500).json({ error: "Database error" });
      if (result.length > 0)
        return res.status(400).json({ error: "Email already registered" });

      // Hash password
      const hashedPassword = await bcrypt.hash(password, 10);

      // Insert into User table
      db.query(
        "INSERT INTO User (email, password_hash, role, created_at) VALUES (?, ?, ?, NOW())",
        [email, hashedPassword, "student"],
        (err, userResult) => {
          if (err) return res.status(500).json({ error: "User insert failed" });

          const userId = userResult.insertId;

          // Insert into Student table
          const profileImageUrl = req.files.profileImage[0].path;
          const resumeUrl = req.files.resumeFile[0].path;

          db.query(
            `INSERT INTO Student 
            (user_id, full_name, phone, branch, cgpa, graduation_year, profile_image, resume_file, created_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, NOW())`,
            [
              userId,
              full_name,
              phone,
              branch,
              cgpa || null,
              graduation_year || null,
              profileImageUrl,
              resumeUrl,
            ],
            (err2) => {
              if (err2) return res.status(500).json({ error: "Student insert failed" });

              return res.status(201).json({ message: "Registration successful" });
            }
          );
        }
      );
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({ error: "Server error" });
  }
};


// LOGIN USER
exports.loginUser = (req, res) => {
  const { email, password } = req.body;

  if (!email || !password)
    return res.status(400).json({ message: "Email & password required" });

  // Find user by email
  const query = "SELECT * FROM User WHERE email = ?";
  db.query(query, [email], async (err, results) => {
    if (err) return res.status(500).json({ message: "Database error", err });

    if (results.length === 0)
      return res.status(401).json({ message: "Invalid email or password" });

    const user = results[0];

    // Check password
    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch)
      return res.status(401).json({ message: "Invalid email or password" });

    // JWT payload
    const payload = {
      user_id: user.user_id,
      role: user.role,
      email: user.email,
    };

    // Generate JWT token
    const token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: "2h",
    });

    res.status(200).json({
      message: "Login successful",
      token,
      role: user.role, // for frontend redirect
    });
  });
};

module.exports = { registerUser };