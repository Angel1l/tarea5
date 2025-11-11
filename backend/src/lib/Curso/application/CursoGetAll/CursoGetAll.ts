import { Curso } from "../../domain/Curso";
import { CursoRepository } from "../../domain/CursoRepository";


export class CursoGetAll{
    constructor(private repository:CursoRepository){}

    async run():Promise<Curso[]>{
       return this.repository.getAll()
    }
}