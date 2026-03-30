import jwt from 'jsonwebtoken';
import dotenv from "dotenv";

dotenv.config();

// https://www.slingacademy.com/article/authentication-authorization-expressjs-jwt/

export const authenticateToken = (req, res, next) => {
  try {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Token required'});
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid or expired token'});
    }

    req.user = user;
    next();
  })
  } catch (error) {
    console.error("Authentication error:", error);
    return res.status(500).json({ error: 'Internal authentication error' });
  }
}