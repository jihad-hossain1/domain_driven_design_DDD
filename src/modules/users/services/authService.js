import jwt from 'jsonwebtoken';

export class AuthService {
  constructor() {
    this.secret = process.env.JWT_SECRET || 'supersecret';
  }

  signJWT(props) {
    return jwt.sign(props, this.secret, {
      expiresIn: '1d'
    });
  }

  decodeJWT(token) {
    return new Promise((resolve, reject) => {
      jwt.verify(token, this.secret, (err, decoded) => {
        if (err) return resolve(null);
        return resolve(decoded);
      });
    });
  }
}
