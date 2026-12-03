import { Body, Controller, Get, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { UsuariosService } from '../usuarios/usuarios.service.js';
import { AuthService } from './auth.service.js';
import { Public, UsuarioActual, type UsuarioToken } from './dto/decorators.js';
import { LoginDto } from './dto/login.dto.js';
import { RegistroDto } from './dto/registro.dto.js';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly usuariosService: UsuariosService,
  ) {}

  @Public()
  @Post('registro')
  registro(@Body() dto: RegistroDto) {
    return this.authService.registro(dto);
  }

  @Public()
  @Post('login')
  @HttpCode(HttpStatus.OK)
  login(@Body() dto: LoginDto) {
    return this.authService.login(dto);
  }

  @Get('perfil') // requiere token
  perfil(@UsuarioActual() usuario: UsuarioToken) {
    return this.usuariosService.findById(usuario.sub);
  }
}
