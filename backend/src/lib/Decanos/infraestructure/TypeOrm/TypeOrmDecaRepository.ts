import { Repository } from "typeorm";
import { DecaRepository } from "../../domain/DecaRepository";
import { InjectRepository } from "@nestjs/typeorm";
import { Deca } from "../../domain/Deca";
import { DecaCedu } from "../../domain/DecaCedu";
import { TypeOrmDecaEntity } from "./TypeOrmDecaEnity";
import { DecaName } from "../../domain/DecaName";
import { DecaLastName } from "../../domain/DecaLastName";
import { DecaCel } from "../../domain/DecaCel";

export class TypeOrmDecaRepository implements DecaRepository{
    constructor (@InjectRepository (TypeOrmDecaEntity)
     private readonly repository:Repository<TypeOrmDecaEntity>){

    }

    private mapDomain(u: TypeOrmDecaEntity){
        return new Deca(
            new DecaCedu(u.cedula),
            new DecaName(u.name),
            new DecaLastName(u.lastname),
            new DecaCel(u.celular)
        )
    }
    async getAll():Promise<Deca[]>{
        const Decas = await this.repository.find();
        return Decas.map((u)=>this.mapDomain(u))
    }

    async getOneById(id: DecaCedu): Promise<Deca | null> {
        const deca = await this.repository.findOne({
            where:{
                cedula: id.value,
            }
        });
        if (!deca) return null;
        return this.mapDomain(deca)
    }

    async edit(deca: Deca): Promise<void> {
        await this.repository.update(deca.cedula.value,{
        name:deca.name.value,
        lastname: deca.lastname.value,
        celular: deca.celular.value
    });
    
}

async create(deca: Deca): Promise<void> {
    await this.repository.save({
        name:deca.name.value,
        lastname:deca.lastname.value,
        celular:deca.celular.value

    });
}

async delete(codigo: DecaCedu): Promise<void> {
         await this.repository.delete(codigo.value)
      }
    
}