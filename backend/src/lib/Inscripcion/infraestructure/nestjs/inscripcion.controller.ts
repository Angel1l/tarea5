import { Body, Controller, Delete, Get, Inject, NotFoundException, Param, Post, Put } from '@nestjs/common';
import { Create, Edit, FindOneParams } from './Validators';
import { InscripcionGetAll } from '../../application/InscripcionGetAll/InscripcionGetAll';
import { InscripcionGetOneById } from '../../application/InscripcionGetOneById/InscripcionGetOneById';
import { InscripcionCreate } from '../../application/InscripcionCreate/InscripcionCreate';
import { InscripcionEdit } from '../../application/InscripcionEdit/InscripcionEdit';
import { InscripcionDelete } from '../../application/InscripcionDelete/InscripcionDelete';
import { InscripcionErrorValue } from '../../domain/InscripcionErrorValue';


@Controller('inscripcion')
export class InscripcionController {
   constructor(
      @Inject('InscripcionGetAll') private readonly inscripcionGetAll:InscripcionGetAll,
      @Inject('InscripcionGetOneById') private readonly inscripcionGetoneById:InscripcionGetOneById,
      @Inject('InscripcionCreate') private readonly inscripcionCreate:InscripcionCreate,
      @Inject('InscripcionEdit') private readonly inscripcionEdit:InscripcionEdit,
      @Inject('InscripcionDelete') private readonly inscripcionDelete:InscripcionDelete,
   ){}

   @Get()
   async getAll(){
      return (await this.inscripcionGetAll.run()).map((u)=>u.toPlainObject());
   }

   @Get(':id')
   async getOneById(@Param() params: FindOneParams){
      try{
         return (await this.inscripcionGetoneById.run(params.Nro_Inscripcion)).toPlainObject();
      }catch(error){
         if(error instanceof InscripcionErrorValue){
            throw new NotFoundException();
         }
         throw error;
      }}
   
   @Post()
   async create(@Body() body: Create){
      return await this.inscripcionCreate.run(
         '0',
         body.codigo,
         body.Nro_ID,    
         body.periodo            
      );
   }

   @Put(':id')
   async edit(@Param() params: FindOneParams, @Body() body:Edit){
      return await this.inscripcionEdit.run(
         params.Nro_Inscripcion, 
         body.codigo,
         body.Nro_ID,
         body.periodo)
   }

   @Delete(':id')
   async delete(@Param() params: FindOneParams){
      return await this.inscripcionDelete.run(params.Nro_Inscripcion);
   }


   

}