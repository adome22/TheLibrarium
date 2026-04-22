import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import pool from "../config/db.js";

export const register = async (req, res) => {
    try {
        
        const { username, password } = req.body;
        
        // Username and password validation
        if (!username || !password) {
            return res.status(400).json({ error: "Username and password required"});
        }
        

        // password length validation
        if (password.length < 8) {
            return res.status(400).json({ error: "Password must be at least 8 characters long" });
        }

        // Check if the user exists
        const userExists = await pool.query(
            "SELECT id FROM users WHERE username = $1",
            [username]
        );

        // Error handling username
        if (userExists.rows.length > 0) {
            return res.status(409).json({ error: "Username exists" });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 12);

        // Create new user
        const newUser = await pool.query(
            `INSERT INTO users (username, password_hash)
              VALUES($1, $2)
              RETURNING id, username, created_at`,
              [username, hashedPassword]
        );

        // Create JWT token
        const token = jwt.sign(
            { userId: newUser.rows[0].id, username: newUser.rows[0].username },
            process.env.JWT_SECRET,
            { expiresIn: "1h"}
        );

        // Set a cookie
        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production', // only HTTPS in production
            sameSite: process.env.NODE_ENV === 'production' ?  'none' : 'lax',
            maxAge: 60 * 60 * 1000,
            path: '/'
        })

        // Success message
        res.status(201).json({
            message: "User created successfully",
            user: newUser.rows[0]
        });
           
    } catch (error) {
        console.error("Registration error:" , error);
        res.status(500).json({ error: "Internal server error" });
    }
}

export const login = async (req, res) => {
    try {
        const { username, password } = req.body;

        // Find the user
        const userResult = await pool.query(
            "SELECT id, username, password_hash FROM users WHERE username = $1",
            [username]
        );

        // Error handling for userResult
        if (userResult.rows.length === 0) {
            return res.status(401).json({ error: "Invalid username or password" });
        }
        // Initialize the userResult into user variable
        const user = userResult.rows[0];

        // Verify password using bcrypt.compare
        const validPassword = await bcrypt.compare(password, user.password_hash);
        if (!validPassword) {
            return res.status(401).json({ error: "Invalid username or password" });
        }

        // Create JWT token
        const token = jwt.sign(
            {
                userId: user.id,
                username: user.username,
            },
            process.env.JWT_SECRET,
            { expiresIn: "1h"}
        )

        // Set a cookie
        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production', // only HTTPS in production
            sameSite: process.env.NODE_ENV === 'production' ?  'none' : 'lax',
            maxAge: 60 * 60 * 1000,
            path: '/'
        })

        // Remove password hash from the response
        const { password_hash, ...userWithoutPassword } = user;

        // Success message
        res.json({
            message: "Login successful",
            user: userWithoutPassword
        });
    } catch (error) {
        console.error("Login error", error);
        res.status(500).json({ error: "Internal server error" });
    }
};

export const logout = (req, res) => {
    res.clearCookie('token', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: process.env.NODE_ENV === 'production' ?  'none' : 'lax',
        path: '/'
    });
    res.json({ message: "Logged out successfully"})
}

export const getProfile = async (req, res) => {
    try {
        const userId = req.user.userId;

        // Find the user
        const userResult = await pool.query(
            `SELECT id, username, created_at
            FROM users WHERE id = $1`,
            [userId]
        );

        // Error handling user not found
        if (userResult.rows.length === 0) {
            return res.status(404).json({ error: "User not found"});
        }
        
        // Send result back as json
        res.json(userResult.rows[0]);
    } catch (error) {
        console.error("Profile error", error);
        res.status(500).json({ error: "Internal server error" });
    }
};

