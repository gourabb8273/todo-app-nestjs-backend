import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import * as jwt from 'jsonwebtoken';

interface JwtPayload {
  userId: number;
}

@Injectable()
export class AuthGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const token =
      request.session?.accessToken ||
      request.headers?.authorization?.split(' ')[1];
    if (!token) {
      throw new UnauthorizedException('Access denied. Please log in.');
    }
    const secret = process.env.JWT_SECRET;
    if (!secret) {
      throw new UnauthorizedException('JWT secret is not defined.');
    }
    try {
      const decoded = jwt.verify(token, secret) as JwtPayload;
      request.userId = decoded.userId;
      return true;
    } catch {
      throw new UnauthorizedException('Invalid token. Please log in again.');
    }
  }
}
