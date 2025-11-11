import { Repository } from "typeorm";
import { UserRepository } from "../../domain/UserRepository";
import { InjectRepository } from "@nestjs/typeorm";
import { User } from "../../domain/User";
import { UserId } from "../../domain/UserId";
import { TypeOrmUserEntity } from "./TypeOrmUserEnity";
import { UserName } from "../../domain/UserName";
import { UserDireccion } from "../../domain/UserDireccion";
import { UserLastName } from "../../domain/UserLastName";

export class TypeOrmUserRepository implements UserRepository{
    constructor (@InjectRepository (TypeOrmUserEntity)
     private readonly repository:Repository<TypeOrmUserEntity>){

    }

    private mapDomain(u: TypeOrmUserEntity){
        return new User(
            new UserId(u.id),
            new UserName(u.name),
            new UserDireccion(u.direccion),
            new UserLastName(u.lastname),
        )
    }
    async getAll():Promise<User[]>{
        const Users = await this.repository.find();
        return Users.map((u)=>this.mapDomain(u))
    }

    async getOneById(id: UserId): Promise<User | null> {
        const user = await this.repository.findOne({
            where:{
                id: id.value,
            }
        });
        if (!user) return null;
        return this.mapDomain(user)
    }

    async edit(user: User): Promise<void> {
        await this.repository.update(user.id.value,{
        name:user.name.value,
        direccion:user.direccion.value,
        lastname: user.lastname.value,
    });
    
}

async create(user: User): Promise<void> {
    await this.repository.save({
        name:user.name.value,
        direccion:user.direccion.value,
        lastname: user.lastname.value,
    });
}

async delete(codigo: UserId): Promise<void> {
         await this.repository.delete(codigo.value)
      }
    
}