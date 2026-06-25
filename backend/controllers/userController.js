import bcrypt from "bcryptjs";
import pool from "../config/db.js";

export const updateUsername = async (req, res) => {
    // Get the username from the request body
    const { username } = req.body;
    // Get the user id from the request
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

        // Error for existing username
        if (checkUsername.rows.length > 0) {
            return res.status(409).json({ error: "Username is already taken" });
        }

        // Update username
        const userResult = await pool.query(
            "UPDATE users SET username = $1 WHERE id = $2 RETURNING id, username",
            [username.trim(), userId]
        );
        // Error for user not found
        if (userResult.rows.length === 0) {
            return res.status(404).json({ message: "User not found" })
        }

        // Success message as JSON
        res.json({
            success: true,
            message: "Username updated successfully",
            user: userResult.rows[0],
        });
    } catch (error) {
        // Sending a generic 500 error to the client.
        res.status(500).json({ message: "Server error updating username" });
    }
};

export const updatePassword = async (req, res) => {
    // Get the password and current password from the request body
    const { password, currentPassword } = req.body;
    // Get the user id from the request
    const userId = req.user.userId;

    try {
        // Error handling password, checking for password that is empty or less than 8 characters
        if (!password || password.length < 8) {
            return res.status(400).json({
                message: "Password must be at least 8 characters long",
            });
        }

        if (!currentPassword) {
            return res.status(400).json({
                message: "Current password is required"
            })
        }

        // Selecting user's password_hash
        const userResult = await pool.query(
            "SELECT password_hash FROM users WHERE id = $1",
            [userId]
        );

        // Error for user not found
        if (userResult.rows.length === 0) {
            return res.status(404).json({ message: "User not found" });
        }

    
        // Check if current password matches
        if (currentPassword) {
            
            // compare currentPassword with password hash
            const isValidPassword = await bcrypt.compare(
                currentPassword,
                userResult.rows[0].password_hash
            );

            // Returns an error if the currentPassword does not match with the password_hash
            if (!isValidPassword) {
                return res.status(401).json({
                    message: "Current password is incorrect"
                });
            }
            // Hash the password
            const hashedPassword = await bcrypt.hash(password, 12);

            // Update the old password_hash with a new password
            await pool.query(
                "UPDATE users SET password_hash = $1 WHERE id = $2",
                [hashedPassword, userId]);

            // Success message
            res.json({
                success: true,
                message: "Password updated successfully",
            });
        }
    } catch (error) {
        // Sending a generic 500 error to the client.
        res.status(500).json({ message: "Server error updating password" });
    }
}

export const deleteUserAndData = async (req, res) => {
    // Get the userId from the request user object
    const userId = req.user.userId;

    // establish a single connection to pool
    const client = await pool.connect();
    try {
        // Begin the transaction (if the transaction fails, rollback)
        await client.query("BEGIN");

        await client.query("DELETE FROM user_books WHERE user_id = $1", [userId]);

        await client.query("DELETE FROM users WHERE id = $1", [userId]);

        await client.query("COMMIT");

        // Clears cookie
        res.clearCookie("token", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
            path: "/",
        })

        return res.json({
            success: true,
            message: "Your account and all related data (collection books) have been permanently deleted.",
        })
    } catch (error) {
        // Rollback the completed queries in the case some of them failed
        await client.query("ROLLBACK");
        return res.status(500).json({ message: "Server error during account deletion." });
    } finally {
        // release the single connection
        client.release();
    }
}