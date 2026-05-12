import jwt from 'jsonwebtoken';
import dotenv from "dotenv";

dotenv.config();

// https://www.slingacademy.com/article/authentication-authorization-expressjs-jwt/

export const authenticateToken = (req, res, next) => {
  try {
    
    const token = req.cookies.token;

    if (!token) {
      return res.status(401).json({ error: 'Token required' });
    }

    jwt.verify(token, process.env.JWT_SECRET, (error, user) => {
      if (error) {
        return res.status(403).json({ error: 'Invalid or expired token' });
      }

      req.user = user;
      next();
    })
  } catch (error) {
    console.error("Authentication error:", error);
    return res.status(500).json({ error: 'Internal authentication error' });
  }
}