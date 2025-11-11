import { Module } from '@nestjs/common';
import { DocController } from './doc.controller';
import { TypeOrmDocRepository } from '../TypeOrm/TypeOrmDocRepository';
import { DocGetAll } from '../DocGetAll/DocGetAll';
import { DocGetOneById } from '../DocGetOneById/DocGetOneById';
import { DocCreate } from '../DocCreate/DocCreate';
import { DocEdit } from '../DocEdit/DocEdit';
import { DocDelete } from '../DocDelete/DocDelete';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TypeOrmDocEntity } from '../TypeOrm/TypeOrmDocEnity';


@Module({
  imports:[TypeOrmModule.forFeature([TypeOrmDocEntity])],
  controllers: [DocController],
  providers:[
    {
      provide: 'DocRepository',
      useClass: TypeOrmDocRepository
    },
    {
      provide: 'DocGetAll',
      useFactory:(repository: TypeOrmDocRepository)=>new DocGetAll(repository),
      inject:['DocRepository']
    },
    {
      provide: 'DocGetOneById',
      useFactory:(repository: TypeOrmDocRepository)=>new DocGetOneById(repository),
      inject:['DocRepository']
    },
    {
      provide: 'DocCreate',
      useFactory:(repository: TypeOrmDocRepository)=>new DocCreate(repository),
      inject:['DocRepository']
    },
    {
       provide: 'DocEdit',
      useFactory:(repository: TypeOrmDocRepository)=>new DocEdit(repository),
      inject:['DocRepository']
    },
    {
      provide: 'DocDelete',
      useFactory:(repository: TypeOrmDocRepository)=>new DocDelete(repository),
      inject:['DocRepository']
    },
  ]
})
export class DocModule {}
