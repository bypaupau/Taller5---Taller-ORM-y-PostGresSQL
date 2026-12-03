import { createParamDecorator, type ExecutionContext, SetMetadata } from '@nestjs/common';
import { Rol } from '../../usuarios/usuario.entity.js';

export const IS_PUBLIC = 'isPublic';
export const ROLES = 'roles';

export const Public = () => SetMetadata(IS_PUBLIC, true);
export const Roles = (...roles: Rol[]) => SetMetadata(ROLES, roles);

// Lo que el AuthGuard guarda en request.usuario (el payload del token)
export interface UsuarioToken {
  sub: number;
  email: string;
  rol: Rol;
}

// Reto sesión 6: @UsuarioActual() evita repetir req.usuario en cada controlador
export const UsuarioActual = createParamDecorator(
  (_data: unknown, context: ExecutionContext): UsuarioToken =>
    context.switchToHttp().getRequest().usuario,
);
