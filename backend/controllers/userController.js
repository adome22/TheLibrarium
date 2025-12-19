import bcrypt from "bcryptjs";
import pool from "../config/db.js";

export const updateUsername = async (req, res) => {
    const { username } = req.body;
    const userId = req.user.userId;

    try {
        // Username input validation
        if (!username || username.trim().length < 3) {
            return res.status(400).json({
                message: "Username must be at least 3 characters long",
            });
        }

        // Check if username exists already
        const checkUsername = await pool.query(
            "SELECT id FROM users WHERE username = $1 and id != $2",
            [username.trim(), userId]
        );

        if (checkUsername.rows.length > 0) {
            return res.status(409).json({ error: "Username is already taken" });
        }

        // Update username
        const userResult = await pool.query(
            "UPDATE users SET username = $1 WHERE id = $2 RETURNING id, username",
            [username.trim(), userId]
        );

        if (userResult.rows.length === 0) {
            return res.status(404).json({ message: "User not found"})
        }
       
        // Success message
        res.json({
            success: true,
            message: "Username updated successfully",
            user: userResult.rows[0],
        });
    } catch (error) {
        console.error("Username update error", error);
        res.status(500).json({ message: "Server error updaing username" });
    }
};

export const updatePassword = async (req, res) => {
    const { password, currentPassword } = req.body;
    const userId = req.user.userId;

    try {

        // Error handling password
        if (!password || password.length < 6) {
            return res.status(400).json({
                message: "Password must be at least 6 characters long",
            });
        }

        // Selecting user's password_hash
        const userResult = await pool.query(
            "SELECT password_hash FROM users WHERE id = $1",
            [userId]
        );

        if (userResult.rows.length === 0) {
            return res.status(404).json({ message: "User not found" });
        }

        // Check if current password matches
        if (currentPassword) {
            const isValidPassword = await bcrypt.compare(
                currentPassword,
                userResult.rows[0].password_hash
            );

            if (!isValidPassword) {
                return res.status(401).json({
                    message: "Current password is incorrect"
                });
            }
        }
        // Hash the password
        const hashedPassword = await bcrypt.hash(password, 8);
        
        // Update the old password_hash with a new password
        await pool.query(
            "UPDATE users SET password_hash = $1 WHERE id = $2",
            [hashedPassword, userId]
        );

        // Success message
        res.json({
            success: true,
            message: "Password updated successfully",
        });
    } catch (error) {
        console.error("Password update error:", error);
        res.status(500).json({ message: "Server error updating password"});
    }
}