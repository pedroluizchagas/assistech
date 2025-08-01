import { SetMetadata } from '@nestjs/common';

export const ROLES_KEY = 'roles';

export type UserRole = 'OWNER' | 'MANAGER' | 'TECH';

export const RequiresRole = (...roles: UserRole[]) => SetMetadata(ROLES_KEY, roles);

// Guard para verificar roles
export class RolesGuard {
  canActivate(context: any): boolean {
    const requiredRoles = Reflect.getMetadata(ROLES_KEY, context.getHandler());
    if (!requiredRoles) {
      return true;
    }

    const { user } = context.switchToHttp().getRequest();
    if (!user) {
      return false;
    }

    return requiredRoles.some((role: UserRole) => user.groups.includes(role));
  }
} 