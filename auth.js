// auth.js

const jwt = require("jsonwebtoken");

const SECRET_KEY = "mySecretKey";

// generate token for a user
function generateToken(userId) {
    return jwt.sign({ userId }, SECRET_KEY, { expiresIn: "1h" });
}

// validate token
function validateToken(token) {
    try {
        return jwt.verify(token, SECRET_KEY);
    } catch (err) {
        return false;
    }
}

module.exports = { generateToken, validateToken };
