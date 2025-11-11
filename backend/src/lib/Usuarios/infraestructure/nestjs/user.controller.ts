import { Body, Controller, Delete, Get, Inject, NotFoundException, Param, Post, Put } from '@nestjs/common';
import { UserGetAll } from '../UserGetAll/UserGetAll';
import { UserGetOneById } from '../UserGetOneById/UserGetOneById';
import { UserCreate } from '../UserCreate/UserCreate';
import { UserEdit } from '../UserEdit/UserEdit';
import { UserDelete } from '../UserDelete/UserDelete';
import { UserErrorValue } from '../../domain/UserErrorValue';
import { create } from 'domain';
import { Create, FindOneParams, edit } from './Validators';

@Controller('user')
export class UserController {

    constructor(
        @Inject('UserGetAll') private readonly UserGetAll:UserGetAll, 
        @Inject('UserGetOneById') private readonly userGetOneById: UserGetOneById,
        @Inject('UserCreate') private readonly userCreate: UserCreate,
        @Inject('UserEdit') private readonly UserEdit: UserEdit,
        @Inject('UserDelete') private readonly UserDelete: UserDelete
    ){}

    @Get()
    async getAll (){
        return (await this.UserGetAll.run()).map((u)=>u.toPlainObject());
    }

    @Get(':id')
    async getOneById(@Param() params:FindOneParams){
        try{
            return(await this.userGetOneById.run(params.id)).toPlainObject();
        }catch(error){
            if(error instanceof UserErrorValue){
                throw new NotFoundException();
            }
            throw error;
        }
    }

    @Post()
    async create(@Body() body:Create){
        return await this.userCreate.run(
            '0',
            body.name,
            body.direccion,
            body.lastname,
        );
    }

    @Put(':id')
    async edit(@Param() params:FindOneParams, @Body() body:edit){
        return await this.UserEdit.run(
            params.id,
            body.name,
            body.direccion,
            body.lastname,
        )
    }

    @Delete(':id')
    async delete(@Param() params:FindOneParams){
        return await this.UserDelete.run(params.id)
    }
}
