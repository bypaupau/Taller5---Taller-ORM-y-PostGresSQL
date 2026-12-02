import { SetMetadata } from '@nestjs/common';
import { Rol } from '../../usuarios/usuario.entity.js';

export const IS_PUBLIC = 'isPublic';
export const ROLES = 'roles';

export const Public = () => SetMetadata(IS_PUBLIC, true);
export const Roles = (...roles: Rol[]) => SetMetadata(ROLES, roles);
