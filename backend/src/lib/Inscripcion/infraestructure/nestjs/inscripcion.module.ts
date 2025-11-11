import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TypeOrmInscripcionEntity } from '../TypeOrm/TypeOrmInscripcionEntity';
import { InscripcionController } from './inscripcion.controller';
import { TypeOrmInscripcionRepository } from '../TypeOrm/TypeOrmInscripcionRepository';
import { InscripcionGetAll } from '../../application/InscripcionGetAll/InscripcionGetAll';
import { InscripcionGetOneById } from '../../application/InscripcionGetOneById/InscripcionGetOneById';
import { InscripcionCreate } from '../../application/InscripcionCreate/InscripcionCreate';
import { InscripcionEdit } from '../../application/InscripcionEdit/InscripcionEdit';
import { InscripcionDelete } from '../../application/InscripcionDelete/InscripcionDelete';

@Module({
  imports: [TypeOrmModule.forFeature([TypeOrmInscripcionEntity])],
  controllers: [InscripcionController],
  providers: [
    {
      provide: 'InscripcionRepository',
      useClass:  TypeOrmInscripcionRepository
    },
    {
      provide: 'InscripcionGetAll',
      useFactory: (repository:TypeOrmInscripcionRepository)=> new InscripcionGetAll(repository),
      inject: ['InscripcionRepository']
    },
    {
      provide: 'InscripcionGetOneById',
      useFactory: (repository:TypeOrmInscripcionRepository)=> new InscripcionGetOneById(repository),
      inject: ['InscripcionRepository']
    },
    {
      provide: 'InscripcionCreate',
      useFactory: (repository:TypeOrmInscripcionRepository)=> new InscripcionCreate(repository),
      inject: ['InscripcionRepository']
    },
    {
      provide: 'InscripcionEdit',
      useFactory: (repository:TypeOrmInscripcionRepository)=> new InscripcionEdit(repository),
      inject: ['InscripcionRepository']
    },
    {
      provide: 'InscripcionDelete',
      useFactory: (repository:TypeOrmInscripcionRepository)=> new InscripcionDelete(repository),
      inject: ['InscripcionRepository']
    },
  ],
})
export class InscripcionModule {}
