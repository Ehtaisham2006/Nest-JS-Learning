import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Request } from 'express';
import jwt from 'jsonwebtoken';
import jwksRsa from 'jwks-rsa';

@Injectable()
export class SupabaseAuthGuard implements CanActivate {
  private jwksClient: jwksRsa.JwksClient;

  constructor(private configService: ConfigService) {
    const supabaseUrl = this.configService.get<string>('SUPABASE_URL');
    this.jwksClient = jwksRsa({
      jwksUri: `${supabaseUrl}/auth/v1/.well-known/jwks.json`,
      cache: true,
      rateLimit: true,
    });
  }

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context
      .switchToHttp()
      .getRequest<Request & { user?: string | jwt.JwtPayload }>();
    const authHeader = request.headers['authorization'];

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new UnauthorizedException('No Token Provided!');
    }

    const token = authHeader.split(' ')[1];

    try {
      const decodedHeader = jwt.decode(token, { complete: true });
      const kid = decodedHeader?.header.kid;
      if (!kid) {
        throw new Error('Missing kid in token header');
      }

      const key = await this.jwksClient.getSigningKey(kid);
      const publicKey = key.getPublicKey();

      const decode = jwt.verify(token, publicKey, { algorithms: ['ES256'] });
      request.user = decode;
      return true;
    } catch (error) {
      console.log(
        'JWT Verify Error:',
        error instanceof Error ? error.message : error,
      );
      throw new UnauthorizedException('Invalid Token');
    }
  }
}