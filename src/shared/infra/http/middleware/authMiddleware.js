import jwt from 'jsonwebtoken';

export const ensureAuthenticated = (req, res, next) => {
  const token = req.headers['authorization'];
  if (token) {
    const pureToken = token.replace('Bearer ', '');
    jwt.verify(pureToken, process.env.JWT_SECRET || 'supersecret', (err, decoded) => {
      if (err) {
        return res.status(403).json({ message: 'Failed to authenticate token.' });
      } else {
        req.decoded = decoded;
        next();
      }
    });
  } else {
    return res.status(403).send({ message: 'No token provided.' });
  }
};
