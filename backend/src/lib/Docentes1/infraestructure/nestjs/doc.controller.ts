import { Body, Controller, Delete, Get, Inject, NotFoundException, Param, Post, Put } from '@nestjs/common';
import { DocGetAll } from '../DocGetAll/DocGetAll';
import { DocGetOneById } from '../DocGetOneById/DocGetOneById';
import { DocCreate } from '../DocCreate/DocCreate';
import { DocEdit } from '../DocEdit/DocEdit';
import { DocDelete } from '../DocDelete/DocDelete';
import { DocErrorValue } from '../../domain/DocErrorValue';
import { Create, FindOneParams, edit } from './Validators';

@Controller('Doc')
export class DocController {

    constructor(
        @Inject('DocGetAll') private readonly DocGetAll:DocGetAll, 
        @Inject('DocGetOneById') private readonly DocGetOneById: DocGetOneById,
        @Inject('DocCreate') private readonly DocCreate: DocCreate,
        @Inject('DocEdit') private readonly DocEdit: DocEdit,
        @Inject('DocDelete') private readonly DocDelete: DocDelete
    ){}

    @Get()
    async getAll (){
        return (await this.DocGetAll.run()).map((u)=>u.toPlainObject());
    }

    @Get(':id')
    async getOneById(@Param() params:FindOneParams){
        try{
            return(await this.DocGetOneById.run(params.id)).toPlainObject();
        }catch(error){
            if(error instanceof DocErrorValue){
                throw new NotFoundException();
            }
            throw error;
        }
    }

    @Post()
    async create(@Body() body:Create){
        return await this.DocCreate.run(
            '0',
            body.name,
            body.lastname,
            body.titulo,
            body.numero
        );
    }

    @Put(':id')
    async edit(@Param() params:FindOneParams, @Body() body:edit){
        return await this.DocEdit.run(
            params.id,
            body.name,
            body.lastname,
            body.titulo,
            body.numero
        )
    }

    @Delete(':id')
    async delete(@Param() params:FindOneParams){
        return await this.DocDelete.run(params.id)
    }
}
