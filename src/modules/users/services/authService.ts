
import * as jwt from 'jsonwebtoken';

export interface IAuthService {
  signJWT(props: any): string;
  decodeJWT(token: string): Promise<any>;
}

export class AuthService implements IAuthService {
  private secret: string;

  constructor() {
    this.secret = process.env.JWT_SECRET || 'supersecret';
  }

  public signJWT(props: any): string {
    return jwt.sign(props, this.secret, {
      expiresIn: '1d'
    });
  }

  public decodeJWT(token: string): Promise<any> {
    return new Promise((resolve, reject) => {
      jwt.verify(token, this.secret, (err, decoded) => {
        if (err) return resolve(null);
        return resolve(decoded);
      });
    });
  }
}
