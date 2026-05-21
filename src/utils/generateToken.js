const jwt = require('jsonwebtoken');

// This function is gonna generate a JWT token and its gonna store part of the user information in that token
const generateToken = (userId) => {
    const payload = { id: userId };
    const token = jwt.sign(payload, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRES_IN || "7d",
    });

    return token;
};

module.exports = {generateToken};