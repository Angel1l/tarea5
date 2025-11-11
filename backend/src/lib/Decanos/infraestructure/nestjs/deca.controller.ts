import { Body, Controller, Delete, Get, Inject, NotFoundException, Param, Post, Put } from '@nestjs/common';
import { DecaGetAll } from '../DecaGetAll/DecaGetAll';
import { DecaGetOneById } from '../DecaGetOneById/DecaGetOneById';
import { DecaCreate } from '../DecaCreate/DecaCreate';
import { DecaEdit } from '../DecaEdit/DecaEdit';
import { DecaDelete } from '../DecaDelete/DecaDelete';
import { DecaErrorValue } from '../../domain/DecaErrorValue';
import { create } from 'domain';
import { Create, FindOneParams, edit } from './Validators';

@Controller('Deca')
export class DecaController {

    constructor(
        @Inject('DecaGetAll') private readonly DecaGetAll:DecaGetAll, 
        @Inject('DecaGetOneById') private readonly DecaGetOneById: DecaGetOneById,
        @Inject('DecaCreate') private readonly DecaCreate: DecaCreate,
        @Inject('DecaEdit') private readonly DecaEdit: DecaEdit,
        @Inject('DecaDelete') private readonly DecaDelete: DecaDelete
    ){}

    @Get()
    async getAll (){
        return (await this.DecaGetAll.run()).map((u)=>u.toPlainObject());
    }

    @Get(':id')
    async getOneById(@Param() params:FindOneParams){
        try{
            return(await this.DecaGetOneById.run(params.cedula)).toPlainObject();
        }catch(error){
            if(error instanceof DecaErrorValue){
                throw new NotFoundException();
            }
            throw error;
        }
    }

    @Post()
    async create(@Body() body:Create){
        return await this.DecaCreate.run(
            "0",
            body.name,
            body.lastname,
            body.celular
        );
    }

    @Put(':id')
    async edit(@Param() params:FindOneParams, @Body() body:edit){
        return await this.DecaEdit.run(
            params.cedula,
            body.name,
            body.lastname,
            body.celular
        )
    }

    @Delete(':id')
    async delete(@Param() params:FindOneParams){
        return await this.DecaDelete.run(params.cedula)
    }
}
