import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TypeOrmFacultadEntity } from '../TypeOrm/TypeOrmFacultadEntity';
import { FacultadController } from './facultad.controller';
import { TypeOrmFacultadRepository } from '../TypeOrm/TypeOrmFacultadRepository';
import { FacultadDelete } from '../../application/FacultadDelete/FacultadDelete';
import { FacultadEdit } from '../../application/FacultadEdit/FacultadEdit';
import { FacultadCreate } from '../../application/FacultadCreate/FacultadCreate';
import { FacultadGetOneById } from '../../application/FacultadGetOneById/FacultadGetOneById';
import { FacultadGetAll } from '../../application/FacultadGetAll/FacultadGetAll';

@Module({
  imports: [TypeOrmModule.forFeature([TypeOrmFacultadEntity])],
  controllers: [FacultadController],
  providers: [
    {
      provide: 'FacultadRepository',
      useClass:  TypeOrmFacultadRepository
    },
    {
      provide: 'FacultadGetAll',
      useFactory: (repository:TypeOrmFacultadRepository)=> new FacultadGetAll(repository),
      inject: ['FacultadRepository']
    },
    {
      provide: 'FacultadGetOneById',
      useFactory: (repository:TypeOrmFacultadRepository)=> new FacultadGetOneById(repository),
      inject: ['FacultadRepository']
    },
    {
      provide: 'FacultadCreate',
      useFactory: (repository:TypeOrmFacultadRepository)=> new FacultadCreate(repository),
      inject: ['FacultadRepository']
    },
    {
      provide: 'FacultadEdit',
      useFactory: (repository:TypeOrmFacultadRepository)=> new FacultadEdit(repository),
      inject: ['FacultadRepository']
    },
    {
      provide: 'FacultadDelete',
      useFactory: (repository:TypeOrmFacultadRepository)=> new FacultadDelete(repository),
      inject: ['FacultadRepository']
    },
  ],
})
export class FacultadModule {}
