import { createParamDecorator, ExecutionContext } from '@nestjs/common';

export interface AuthUser {
  uid: string;
  email?: string;
  name?: string;
}

export const CurrentUser = createParamDecorator((_data: unknown, ctx: ExecutionContext): AuthUser => {
  const req = ctx.switchToHttp().getRequest();
  return req.user || { uid: 'dev-user', email: 'pilot@pcd.local', name: 'Pilot Participant' };
});
