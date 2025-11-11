import { Body, Controller, Delete, Get, Inject, NotFoundException, Param, Post, Put } from '@nestjs/common';
import { Create, Edit, FindOneParams } from './Validators';
import { FacultadErrorValue } from '../../domain/FacultadErrorValue';
import { FacultadGetAll } from '../../application/FacultadGetAll/FacultadGetAll';
import { FacultadGetOneById } from '../../application/FacultadGetOneById/FacultadGetOneById';
import { FacultadCreate } from '../../application/FacultadCreate/FacultadCreate';
import { FacultadEdit } from '../../application/FacultadEdit/FacultadEdit';
import { FacultadDelete } from '../../application/FacultadDelete/FacultadDelete';


@Controller('facultad')
export class FacultadController {
   constructor(
      @Inject('FacultadGetAll') private readonly facultadGetAll:FacultadGetAll,
      @Inject('FacultadGetOneById') private readonly facultadGetoneById:FacultadGetOneById,
      @Inject('FacultadCreate') private readonly facultadCreate:FacultadCreate,
      @Inject('FacultadEdit') private readonly facultadEdit:FacultadEdit,
      @Inject('FacultadDelete') private readonly facultadDelete:FacultadDelete,
   ){}

   @Get()
   async getAll(){
      return (await this.facultadGetAll.run()).map((u)=>u.toPlainObject());
   }

   @Get(':numero')
   async getOneById(@Param() params: FindOneParams){
      try{
         return (await this.facultadGetoneById.run(params.numero)).toPlainObject();
      }catch(error){
         if(error instanceof FacultadErrorValue){
            throw new NotFoundException();
         }
         throw error;
      }}
   
   @Post()
   async create(@Body() body: Create){
      return await this.facultadCreate.run(
         '0',
         body.nombre,
         body.ubicacion,
         body.cedula         
      );
   }

   @Put(':numero')
   async edit(@Param() params: FindOneParams, @Body() body:Edit){
      return await this.facultadEdit.run(
         params.numero, 
         body.nombre,
         body.ubicacion,
         body.cedula)
   }

   @Delete(':numero')
   async delete(@Param() params: FindOneParams){
      return await this.facultadDelete.run(params.numero);
   }


   

}