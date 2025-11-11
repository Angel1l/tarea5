import { Curso } from "../../domain/Curso";
import { CursoErrorValue } from "../../domain/CursoErrorValue";
import { CursoId } from "../../domain/CursoId";
import { CursoRepository } from "../../domain/CursoRepository";


export class CursoGetOneById{
    constructor(private repository:CursoRepository){}

    async run(id:string):Promise<Curso>{
       const curso = await this.repository.getOneById(new CursoId(id));
       if(!curso) throw new CursoErrorValue("Curso no encontrado")
       return curso 
    }
}