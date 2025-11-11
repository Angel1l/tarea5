import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TypeOrmCursoEntity } from '../TypeOrm/TypeOrmCursoEntity';
import { CursoController } from './curso.controller';
import { TypeOrmCursoRepository } from '../TypeOrm/TypeOrmCursoRepository';
import { CursoGetAll } from '../../application/CursoGetAll/CursoGetAll';
import { CursoGetOneById } from '../../application/CursoGetOneById/CursoGetOneById';
import { CursoCreate } from '../../application/CursoCreate/CursoCreate';
import { CursoEdit } from '../../application/CursoEdit/CursoEdit';
import { CursoDelete } from '../../application/CursoDelete/CursoDelete';

@Module({
  imports: [TypeOrmModule.forFeature([TypeOrmCursoEntity])],
  controllers: [CursoController],
  providers: [
    {
      provide: 'CursoRepository',
      useClass:  TypeOrmCursoRepository
    },
    {
      provide: 'CursoGetAll',
      useFactory: (repository:TypeOrmCursoRepository)=> new CursoGetAll(repository),
      inject: ['CursoRepository']
    },
    {
      provide: 'CursoGetOneById',
      useFactory: (repository:TypeOrmCursoRepository)=> new CursoGetOneById(repository),
      inject: ['CursoRepository']
    },
    {
      provide: 'CursoCreate',
      useFactory: (repository:TypeOrmCursoRepository)=> new CursoCreate(repository),
      inject: ['CursoRepository']
    },
    {
      provide: 'CursoEdit',
      useFactory: (repository:TypeOrmCursoRepository)=> new CursoEdit(repository),
      inject: ['CursoRepository']
    },
    {
      provide: 'CursoDelete',
      useFactory: (repository:TypeOrmCursoRepository)=> new CursoDelete(repository),
      inject: ['CursoRepository']
    },
  ],
})
export class CursoModule {}
