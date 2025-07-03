const jwt = require('jsonwebtoken');
const jwksClient = require('jwks-rsa');
const User = require('../models/user');
const https = require('https');

// Allow self-signed if needed
process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';

// Setup JWKS client for WSO2 IS
const client = jwksClient({
  jwksUri: 'https://143.198.88.114:9443/t/securepass.sltdigitallab.lk/oauth2/jwks',
  strictSsl: false,
  timeout: 30000
});

const requireAuth = async (req, res, next) => {
  // ✅ 1. Get token from header
  const authHeader = req.header('Authorization');
  if (!authHeader?.startsWith('Bearer ')) {
    console.log('❌ No token found');
    return res.status(401).json({ error: 'Unauthorized' });
  }

  const token = authHeader.replace('Bearer ', '').trim();

  try {
    // ✅ 2. Decode header to get `kid`
    const decodedHeader = jwt.decode(token, { complete: true });
    if (!decodedHeader?.header?.kid) {
      throw new Error('Invalid token: no kid');
    }

    // ✅ 3. Get signing key
    const key = await client.getSigningKey(decodedHeader.header.kid);
    const signingKey = key.getPublicKey();

    // ✅ 4. Verify JWT
    const decoded = jwt.verify(token, signingKey, {
      issuer: 'https://143.198.88.114:9443/t/securepass.sltdigitallab.lk/oauth2/token'
    });

    console.log('✅ Decoded WSO2 JWT:', decoded);

    // ✅ 5. Lookup user in DB using WSO2 `sub`
    const user = await User.findOne({ wso2Id: decoded.sub }).populate('company');

    if (!user) {
      console.log('❌ User not found in DB');
      return res.status(401).json({ error: 'Unauthorized: User not found' });
    }

    // ✅ 6. Attach user to req like your old middleware did
    req.user = user;

    console.log('✅ User authenticated:', user.email);
    next();
  } catch (error) {
    console.error('❌ WSO2 Auth error:', error.message);
    res.status(401).json({ error: 'Unauthorized' });
  }
};

module.exports = requireAuth;
