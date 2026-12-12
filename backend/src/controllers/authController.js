const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { pool } = require("../config/database");

const generateToken = (user) => {
  return jwt.sign(
    {
      id: user.id,
      role: user.role,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "1d",
    }
  );
};

// REGISTER
const register = async (req, res) => {
  const connection = await pool.getConnection();

  try {
    const {
      email,
      password,
      role,
      firstName,
      lastName,
      companyName,
    } = req.body;

    if (!email || !password || !role) {
      return res.status(400).json({
        success: false,
        message: "Please complete all required fields.",
      });
    }

    if (!["worker", "employer"].includes(role)) {
      return res.status(403).json({
        success: false,
        message: "Public admin registration is not allowed.",
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 6 characters.",
      });
    }

    if (role === "worker" && (!firstName || !lastName)) {
      return res.status(400).json({
        success: false,
        message: "First name and last name are required.",
      });
    }

    if (role === "employer" && !companyName) {
      return res.status(400).json({
        success: false,
        message: "Company name is required.",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    await connection.beginTransaction();

    const [existingUsers] = await connection.query(
      "SELECT id FROM users WHERE email = ? LIMIT 1",
      [normalizedEmail]
    );

    if (existingUsers.length > 0) {
      await connection.rollback();

      return res.status(409).json({
        success: false,
        message: "Email already registered.",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const [userResult] = await connection.query(
      `INSERT INTO users (email, password, role, is_active)
       VALUES (?, ?, ?, TRUE)`,
      [normalizedEmail, hashedPassword, role]
    );

    const userId = userResult.insertId;

    if (role === "worker") {
      await connection.query(
        `INSERT INTO workers (
          user_id,
          first_name,
          last_name,
          is_verified,
          is_active
        ) VALUES (?, ?, ?, FALSE, TRUE)`,
        [userId, firstName.trim(), lastName.trim()]
      );
    }

    if (role === "employer") {
      await connection.query(
        `INSERT INTO employers (
          user_id,
          company_name,
          email,
          is_verified,
          is_active
        ) VALUES (?, ?, ?, FALSE, TRUE)`,
        [userId, companyName.trim(), normalizedEmail]
      );
    }

    await connection.commit();

    const user = {
      id: String(userId),
      email: normalizedEmail,
      role,
      createdAt: new Date().toISOString(),
    };

    const token = generateToken({
      id: userId,
      role,
    });

    return res.status(201).json({
      success: true,
      message: "Account created successfully.",
      token,
      user,
    });

  } catch (error) {
    await connection.rollback();

    console.error("Registration Error:", error);

    return res.status(500).json({
      success: false,
      message: "Registration failed. Please try again.",
    });

  } finally {
    connection.release();
  }
};

// LOGIN
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required.",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const [users] = await pool.query(
      `SELECT id, email, password, role, is_active, created_at
       FROM users
       WHERE email = ?
       LIMIT 1`,
      [normalizedEmail]
    );

    if (users.length === 0) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    const user = users[0];

    if (!user.is_active) {
      return res.status(403).json({
        success: false,
        message: "Your account is inactive.",
      });
    }

    const passwordMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!passwordMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    const token = generateToken(user);

    return res.status(200).json({
      success: true,
      message: "Login successful.",
      token,
      user: {
        id: String(user.id),
        email: user.email,
        role: user.role,
        createdAt: user.created_at,
      },
    });

  } catch (error) {
    console.error("Login Error:", error);

    return res.status(500).json({
      success: false,
      message: "Login failed. Please try again.",
    });
  }
};

// GET CURRENT USER
const getMe = async (req, res) => {
  try {
    const [users] = await pool.query(
      `SELECT id, email, role, created_at
       FROM users
       WHERE id = ? AND is_active = TRUE
       LIMIT 1`,
      [req.user.id]
    );

    if (users.length === 0) {
      return res.status(401).json({
        success: false,
        message: "User account not found or inactive.",
      });
    }

    const user = users[0];

    return res.status(200).json({
      success: true,
      user: {
        id: String(user.id),
        email: user.email,
        role: user.role,
        createdAt: user.created_at,
      },
    });

  } catch (error) {
    console.error("Get Current User Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to verify user session.",
    });
  }
};

module.exports = {
  register,
  login,
  getMe,
};