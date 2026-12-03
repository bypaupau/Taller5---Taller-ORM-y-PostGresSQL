import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  JoinTable,
  ManyToMany,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Album } from './album.entity.js';
import { Etiqueta } from './etiqueta.entity.js';
import { Usuario } from '../../usuarios/usuario.entity.js';

@Entity('fotos')
export class Foto {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100 })
  titulo: string;

  @Column({ type: 'text', nullable: true })
  descripcion: string | null;

  @Column({ type: 'float', nullable: true })
  calificacion: number | null;

  @Column({ type: 'varchar', nullable: true })
  ruta: string | null;

  @Column({ type: 'varchar', length: 50, nullable: true })
  fotografo: string | null;

  @CreateDateColumn()
  creadoEn: Date;

  @UpdateDateColumn()
  actualizadoEn: Date;

  // N:1 Muchas fotos pertenecen a un álbum
  @ManyToOne(() => Album, (album) => album.fotos, {
    onDelete: 'SET NULL',
    nullable: true,
  })
  album: Album | null;

  // Reto sesión 6: N:1 Muchas fotos pertenecen a un autor (usuario)
  @ManyToOne(() => Usuario, { onDelete: 'SET NULL', nullable: true })
  @JoinColumn({ name: 'autor_id' })
  autor: Usuario | null;

  // Solo el id del autor: así la respuesta no expone el email del usuario
  @Column({ name: 'autor_id', type: 'int', nullable: true })
  autorId: number | null;

  // N:M Una foto tiene muchas etiquetas y viceversa
  @ManyToMany(() => Etiqueta, (etiqueta) => etiqueta.fotos)
  @JoinTable({
    name: 'fotos_etiquetas',
    joinColumn: { name: 'foto_id' },
    inverseJoinColumn: { name: 'etiqueta_id' },
  })
  etiquetas: Etiqueta[];
}