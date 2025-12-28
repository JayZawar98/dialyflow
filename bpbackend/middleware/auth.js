// Stub middleware for token validation (demo)

const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'Missing token' });
  // In demo accept "demo-token"
  if (token === 'demo-token') return next();
  return res.status(403).json({ message: 'Invalid token' });
};

module.exports = { authenticateToken };
