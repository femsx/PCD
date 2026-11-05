import {
  CanActivate,
  ExecutionContext,
  Injectable,
  Logger,
  OnModuleInit,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Reflector } from '@nestjs/core';
import * as admin from 'firebase-admin';
import { IS_PUBLIC_KEY } from './public.decorator';

@Injectable()
export class FirebaseAuthGuard implements CanActivate, OnModuleInit {
  private readonly logger = new Logger(FirebaseAuthGuard.name);
  private firebaseReady = false;

  constructor(
    private readonly reflector: Reflector,
    private readonly config: ConfigService,
  ) {}

  onModuleInit() {
    const base64 = this.config.get<string>('FIREBASE_SERVICE_ACCOUNT_BASE64');
    if (!base64) {
      this.logger.warn(
        'FIREBASE_SERVICE_ACCOUNT_BASE64 not set – running in pilot/dev auth mode (accepts X-Demo-User header or defaults to dev-user).',
      );
      return;
    }
    try {
      const serviceAccount = JSON.parse(Buffer.from(base64, 'base64').toString('utf8'));
      if (!admin.apps.length) {
        admin.initializeApp({
          credential: admin.credential.cert(serviceAccount),
        });
      }
      this.firebaseReady = true;
      this.logger.log('Firebase Admin initialized.');
    } catch (err) {
      this.logger.error('Failed to initialize Firebase Admin:', err);
    }
  }

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (isPublic) return true;

    const req = context.switchToHttp().getRequest();
    const authHeader: string | undefined = req.headers['authorization'];

    if (!this.firebaseReady) {
      const demoUid = (req.headers['x-demo-user'] as string) || 'dev-user';
      const demoEmail = (req.headers['x-demo-email'] as string) || `${demoUid}@pilot.pcd`;
      req.user = { uid: demoUid, email: demoEmail, name: demoUid };
      return true;
    }

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new UnauthorizedException('Missing or invalid Authorization header');
    }

    const token = authHeader.slice('Bearer '.length).trim();
    try {
      const decoded = await admin.auth().verifyIdToken(token);
      req.user = {
        uid: decoded.uid,
        email: decoded.email,
        name: decoded.name || decoded.email,
      };
      return true;
    } catch (err) {
      throw new UnauthorizedException('Invalid or expired Firebase ID token');
    }
  }
}
