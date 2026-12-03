import { NestFactory } from '@nestjs/core';
import bcrypt from 'bcrypt';
import { DataSource } from 'typeorm';
import { AppModule } from './app.module.js';
import { Foto } from './fotos/entities/foto.entity.js';
import { Album } from './fotos/entities/album.entity.js';
import { Etiqueta } from './fotos/entities/etiqueta.entity.js';
import { Rol, Usuario } from './usuarios/usuario.entity.js';

const app = await NestFactory.createApplicationContext(AppModule);
const ds = app.get(DataSource);

// Vacía las tablas (la intermedia primero) y reinicia los ids
await ds.query(
  'TRUNCATE fotos_etiquetas, fotos, etiquetas, albumes, usuarios RESTART IDENTITY CASCADE',
);

// Usuario administrador (la contraseña se guarda hasheada)
const admin = await ds.getRepository(Usuario).save({
  nombre: 'Admin',
  email: 'admin@album.com',
  password: await bcrypt.hash('Admin12345', 10),
  rol: Rol.ADMIN,
});

const albumes = await ds
  .getRepository(Album)
  .save(['Viajes', 'Guayaquil', 'Naturaleza'].map((nombre) => ({ nombre })));

const etiquetas = await ds
  .getRepository(Etiqueta)
  .save(
    ['playa', 'ciudad', 'noche', 'cielo', 'montaña', 'rio'].map((nombre) => ({
      nombre,
    })),
  );

// Devuelve un elemento al azar de una lista
const azar = <T>(lista: T[]): T =>
  lista[Math.floor(Math.random() * lista.length)];

for (let i = 1; i <= 20; i++) {
  await ds.getRepository(Foto).save({
    titulo: `Foto ${i}`,
    descripcion: `Descripcion de la foto ${i}`,
    calificacion: Math.round(Math.random() * 50) / 10,
    ruta: `https://picsum.photos/id/${i * 10}/600/400`,
    album: azar(albumes),
    autor: admin, // Reto sesión 6: las fotos del seed son del admin
    // 1 o 2 etiquetas distintas (el Set quita duplicados)
    etiquetas: [...new Set([azar(etiquetas), azar(etiquetas)])],
  });
}

console.log('3 álbumes, 6 etiquetas, 20 fotos y 1 admin insertados');
await app.close();
