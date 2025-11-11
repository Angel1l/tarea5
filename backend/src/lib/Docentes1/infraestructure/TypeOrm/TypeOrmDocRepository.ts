import { Repository } from "typeorm";
import { DocRepository } from "../../domain/DocRepository";
import { InjectRepository } from "@nestjs/typeorm";
import { Doc } from "../../domain/Doc";
import { DocId } from "../../domain/DocId";
import { TypeOrmDocEntity } from "./TypeOrmDocEnity";
import { DocName } from "../../domain/DocName";
import { DocTitu } from "../../domain/DocTitu";
import { DocLastName } from "../../domain/DocLastName";
import { DocNum } from "../../domain/DocNum";

export class TypeOrmDocRepository implements DocRepository{
    constructor (@InjectRepository (TypeOrmDocEntity)
     private readonly repository:Repository<TypeOrmDocEntity>){

    }

    private mapDomain(u: TypeOrmDocEntity){
        return new Doc(
            new DocId(u.id),
            new DocName(u.name),
            new DocLastName(u.lastname),
            new DocTitu(u.titulo),
            new DocNum(u.numero)
        )
    }
    async getAll():Promise<Doc[]>{
        const Docs = await this.repository.find();
        return Docs.map((u)=>this.mapDomain(u))
    }

    async getOneById(id: DocId): Promise<Doc | null> {
        const doc = await this.repository.findOne({
            where:{
                id: id.value,
            }
        });
        if (!doc) return null;
        return this.mapDomain(doc)
    }

    async edit(doc: Doc): Promise<void> {
        await this.repository.update(doc.id.value,{
        name:doc.name.value,
        lastname: doc.lastname.value,
        titulo:doc.titulo.value,
        numero: doc.numero.value
    });
    
}

async create(doc: Doc): Promise<void> {
    await this.repository.save({
        name:doc.name.value,
        lastname:doc.lastname.value,
        titulo:doc.titulo.value,
        numero:doc.numero.value

    });
}

async delete(codigo: DocId): Promise<void> {
         await this.repository.delete(codigo.value)
      }
    
}