import { Module } from '@nestjs/common';
import { DecaController } from './deca.controller';
import { TypeOrmDecaRepository } from '../TypeOrm/TypeOrmDecaRepository';
import { DecaGetAll } from '../DecaGetAll/DecaGetAll';
import { DecaGetOneById } from '../DecaGetOneById/DecaGetOneById';
import { DecaCreate } from '../DecaCreate/DecaCreate';
import { DecaEdit } from '../DecaEdit/DecaEdit';
import { DecaDelete } from '../DecaDelete/DecaDelete';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TypeOrmDecaEntity } from '../TypeOrm/TypeOrmDecaEnity';


@Module({
  imports:[TypeOrmModule.forFeature([TypeOrmDecaEntity])],
  controllers: [DecaController],
  providers:[
    {
      provide: 'DecaRepository',
      useClass: TypeOrmDecaRepository
    },
    {
      provide: 'DecaGetAll',
      useFactory:(repository: TypeOrmDecaRepository)=>new DecaGetAll(repository),
      inject:['DecaRepository']
    },
    {
      provide: 'DecaGetOneById',
      useFactory:(repository: TypeOrmDecaRepository)=>new DecaGetOneById(repository),
      inject:['DecaRepository']
    },
    {
      provide: 'DecaCreate',
      useFactory:(repository: TypeOrmDecaRepository)=>new DecaCreate(repository),
      inject:['DecaRepository']
    },
    {
       provide: 'DecaEdit',
      useFactory:(repository: TypeOrmDecaRepository)=>new DecaEdit(repository),
      inject:['DecaRepository']
    },
    {
      provide: 'DecaDelete',
      useFactory:(repository: TypeOrmDecaRepository)=>new DecaDelete(repository),
      inject:['DecaRepository']
    },
  ]
})
export class DecaModule {}
