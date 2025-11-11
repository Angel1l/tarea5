import { Body, Controller, Delete, Get, Inject, NotFoundException, Param, Post, Put } from '@nestjs/common';
import { CursoGetAll} from '../../application/CursoGetAll/CursoGetAll';
import { CursoGetOneById } from '../../application/CursoGetOneById/CursoGetOneById';
import { CursoCreate } from '../../application/CursoCreate/CursoCreate';
import { CursoEdit} from '../../application/CursoEdit/CursoEdit';
import { CursoDelete} from '../../application/CursoDelete/CursoDelete';
import { Create, Edit, FindOneParams } from './Validators';
import { CursoErrorValue } from '../../domain/CursoErrorValue';

@Controller('curso')
export class CursoController {
   constructor(
      @Inject('CursoGetAll') private readonly cursoGetAll:CursoGetAll,
      @Inject('CursoGetOneById') private readonly cursoGetoneById:CursoGetOneById,
      @Inject('CursoCreate') private readonly cursoCreate:CursoCreate,
      @Inject('CursoEdit') private readonly cursoEdit:CursoEdit,
      @Inject('CursoDelete') private readonly cursoDelete:CursoDelete,
   ){}

   @Get()
   async getAll(){
      return (await this.cursoGetAll.run()).map((u)=>u.toPlainObject());
   }

   @Get(':id')
   async getOneById(@Param() params: FindOneParams){
      try{
         return (await this.cursoGetoneById.run(params.id)).toPlainObject();
      }catch(error){
         if(error instanceof CursoErrorValue){
            throw new NotFoundException();
         }
         throw error;
      }}
   
   @Post()
   async create(@Body() body: Create){
      return await this.cursoCreate.run(
         '0',
         body.cedula,
         body.codigo,             
      );
   }

   @Put(':id')
   async edit(@Param() params: FindOneParams, @Body() body:Edit){
      return await this.cursoEdit.run(
         params.id, 
         body.cedula,
         body.codigo)
   }

   @Delete(':id')
   async delete(@Param() params: FindOneParams){
      return await this.cursoDelete.run(params.id);
   }


   

}