import { Body, Controller, Delete, Get, Inject, NotFoundException, Param, Post, Put } from '@nestjs/common';
import { AsignaturaGetAll } from '../../application/AsignaturaGetAll/AsignaturaGetAll';
import { AsignaturaGetOneById } from '../../application/AsignaturaGetOneById/AsignaturaGetOneById';
import { AsignaturaCreate } from '../../application/AsignaturaCreate/AsignaturaCreate';
import { AsignaturaEdit } from '../../application/AsignaturaEdit/AsignaturaEdit';
import { AsignaturaDelete } from '../../application/AsignaturaDelete/AsignaturaDelete';
import { Create, Edit, FindOneParams } from './Validators';
import { AsignaturasErrorValue } from '../../domain/AsignaturasErrorValue';


@Controller('asignatura')
export class AsignaturaController {
   constructor(
      @Inject('AsignaturaGetAll') private readonly asignaturaGetAll:AsignaturaGetAll,
      @Inject('AsignaturaGetOneById') private readonly asignaturaGetoneById:AsignaturaGetOneById,
      @Inject('AsignaturaCreate') private readonly asignaturaCreate:AsignaturaCreate,
      @Inject('AsignaturaEdit') private readonly asignaturaEdit:AsignaturaEdit,
      @Inject('AsignaturaDelete') private readonly asignaturaDelete:AsignaturaDelete,
   ){}

   @Get()
   async getAll(){
      return (await this.asignaturaGetAll.run()).map((u)=>u.toPlainObject());
   }

   @Get(':codigo')
   async getOneById(@Param() params: FindOneParams){
      try{
         return (await this.asignaturaGetoneById.run(params.codigo)).toPlainObject();
      }catch(error){
         if(error instanceof AsignaturasErrorValue){
            throw new NotFoundException();
         }
         throw error;
      }}
   
   @Post()
   async create(@Body() body: Create){
      return await this.asignaturaCreate.run(
         '0',
         body.nombre,
         body.Nro_Creditos         
      );
   }

   @Put(':codigo')
   async edit(@Param() params: FindOneParams, @Body() body:Edit){
      return await this.asignaturaEdit.run(
         params.codigo, 
         body.nombre,
         body.Nro_Creditos)
   }

   @Delete(':codigo')
   async delete(@Param() params: FindOneParams){
      return await this.asignaturaDelete.run(params.codigo);
   }


   

}