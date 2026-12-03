import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { Public, Roles, UsuarioActual, type UsuarioToken } from '../auth/dto/decorators.js';
import { Rol } from '../usuarios/usuario.entity.js';
import { CreateFotoDto } from './dto/create-foto.dto.js';
import { QueryFotosDto } from './dto/query-fotos.dto.js';
import { UpdateFotoDto } from './dto/update-foto.dto.js';
import { Foto } from './entities/foto.entity.js';
import { FotosService, type FotosPaginadas } from './fotos.service.js';

@Controller('fotos')
export class FotosController {
  constructor(private readonly fotosService: FotosService) {}

  @Public()
  @Get()
  findAll(@Query() filtro: QueryFotosDto): Promise<FotosPaginadas> {
    return this.fotosService.findAll(filtro);
  }

  @Public()
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number): Promise<Foto> {
    return this.fotosService.findOne(id);
  }

  @Post() // requiere sesión (201 Created por defecto)
  create(
    @Body() dto: CreateFotoDto,
    @UsuarioActual() usuario: UsuarioToken,
  ): Promise<Foto> {
    return this.fotosService.create(dto, usuario.sub);
  }

  @Patch(':id') // requiere sesión: solo el autor o un admin
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateFotoDto,
    @UsuarioActual() usuario: UsuarioToken,
  ): Promise<Foto> {
    return this.fotosService.update(id, dto, usuario);
  }

  @Roles(Rol.ADMIN) // solo administradores
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT) // 204: éxito sin cuerpo
  remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.fotosService.remove(id);
  }
}
