
import { Request, Response, NextFunction } from 'express';
import * as jwt from 'jsonwebtoken';

export interface DecodedExpressRequest extends Request {
  decoded?: any;
}

export const ensureAuthenticated = (req: Request, res: Response, next: NextFunction) => {
  const token = req.headers['authorization'];
  if (token) {
    const pureToken = token.replace('Bearer ', '');
    jwt.verify(pureToken, process.env.JWT_SECRET || 'supersecret', (err, decoded) => {
      if (err) {
        return res.status(403).json({ message: 'Failed to authenticate token.' });
      } else {
        (req as DecodedExpressRequest).decoded = decoded;
        next();
      }
    });
  } else {
    return res.status(403).send({ message: 'No token provided.' });
  }
};
