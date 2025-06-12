// middleware/validateApiToken.js

const ApiToken = require('../models/apiToken');

async function validateApiToken(req, res, next) {
  try {
    const authHeader = req.headers['authorization'];

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        code: 401,
        message: "Unauthorized: Bearer token missing or improperly formatted."
      });
    }

    const token = authHeader.split(' ')[1].trim();

    if (!token) {
      return res.status(401).json({
        code: 401,
        message: "Unauthorized: Bearer token is missing."
      });
    }

    const apiToken = await ApiToken.findOne({ token });

    if (!apiToken) {
      return res.status(401).json({
        code: 401,
        message: "Unauthorized: API token is invalid."
      });
    }

    if (apiToken.revoked) {
      return res.status(403).json({
        code: 403,
        message: "Forbidden: API token has been revoked."
      });
    }

    if (apiToken.expiresAt && new Date() > apiToken.expiresAt) {
      return res.status(403).json({
        code: 403,
        message: "Forbidden: API token has expired."
      });
    }

    // Attach token info to request (optional, helpful for logging or role-based access)
    req.apiToken = apiToken;

    next(); // Token is valid — continue to the next middleware
  } catch (error) {
    console.error('Token validation error:', error);
    res.status(500).json({
      code: 500,
      message: "Internal server error during token validation."
    });
  }
}

module.exports = validateApiToken;
