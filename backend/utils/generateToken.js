const jwt = require("jsonwebtoken");

/**
 * Generate a signed JWT for a given user id.
 * @param {string} userId
 * @param {boolean} rememberMe - if true, issue a long-lived token
 */
const generateToken = (userId, rememberMe = false) => {
  const expiresIn = rememberMe
    ? process.env.JWT_EXPIRE_REMEMBER || "30d"
    : process.env.JWT_EXPIRE || "1d";

  return jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn });
};

module.exports = generateToken;
