import { StackServerApp, createStackClient } from '@stackframe/stackserver';
import jwt from 'jsonwebtoken'
import jwksClient from 'jwks-rsa';

export const stackServerApp = new StackServerApp({
    projectId: process.env.STACK_PROJECT_ID,
    secretKey: process.env.STACK_SECRET_SERVER_KEY,
    tokenStore: 'express-session',
});

const client = jwksClient({
    jwksUri: process.env.JWKS_URL,
})

function getKey(header, callback) {
    client.getSigningKey(header.kid, (err, key) => {
        const signingKey = key.getPublicKey();
        callback(null, signingKey);
    });
}

export function verifyToken(token) {
    return new Promise((resolve, reject) => {
        jwt.verify(token, getKey, {}, (err, decoded) => {
            if (err) reject(err);
            else resolve(decoded);
        })
    })
}

export function requireAuth() {
    return async (req, res, next) => {
        try {
            const user = await stackServerApp.getUser({ req });
            
            if (!user) {
                return res.status(401).json({ error: 'Not authenticated' });
            }

            req.user = user;
            next();
        } catch (error) {
            console.error('Auth error', error);
            res.status(401).json({ error: 'Invalid session' });
        }
    }
}