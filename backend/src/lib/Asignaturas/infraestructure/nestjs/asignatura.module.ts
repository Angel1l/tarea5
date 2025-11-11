import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TypeOrmAsignaturaEntity } from '../TypeOrm/TypeOrmAsignaturaEntity';
import { AsignaturaController } from './asignatura.controller';
import { TypeOrmAsignaturaRepository } from '../TypeOrm/TypeOrmAsignaturaRepository';
import { AsignaturaGetAll } from '../../application/AsignaturaGetAll/AsignaturaGetAll';
import { AsignaturaGetOneById } from '../../application/AsignaturaGetOneById/AsignaturaGetOneById';
import { AsignaturaCreate } from '../../application/AsignaturaCreate/AsignaturaCreate';
import { AsignaturaEdit } from '../../application/AsignaturaEdit/AsignaturaEdit';
import { AsignaturaDelete } from '../../application/AsignaturaDelete/AsignaturaDelete';

@Module({
  imports: [TypeOrmModule.forFeature([TypeOrmAsignaturaEntity])],
  controllers: [AsignaturaController],
  providers: [
    {
      provide: 'AsignaturaRepository',
      useClass:  TypeOrmAsignaturaRepository
    },
    {
      provide: 'AsignaturaGetAll',
      useFactory: (repository:TypeOrmAsignaturaRepository)=> new AsignaturaGetAll(repository),
      inject: ['AsignaturaRepository']
    },
    {
      provide: 'AsignaturaGetOneById',
      useFactory: (repository:TypeOrmAsignaturaRepository)=> new AsignaturaGetOneById(repository),
      inject: ['AsignaturaRepository']
    },
    {
      provide: 'AsignaturaCreate',
      useFactory: (repository:TypeOrmAsignaturaRepository)=> new AsignaturaCreate(repository),
      inject: ['AsignaturaRepository']
    },
    {
      provide: 'AsignaturaEdit',
      useFactory: (repository:TypeOrmAsignaturaRepository)=> new AsignaturaEdit(repository),
      inject: ['AsignaturaRepository']
    },
    {
      provide: 'AsignaturaDelete',
      useFactory: (repository:TypeOrmAsignaturaRepository)=> new AsignaturaDelete(repository),
      inject: ['AsignaturaRepository']
    },
  ],
})
export class AsignaturaModule {}
