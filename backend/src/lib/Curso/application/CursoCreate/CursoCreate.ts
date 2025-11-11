import { Curso } from "../../domain/Curso";
import { CursoCedula } from "../../domain/CursoCedula";
import { CursoCodigo } from "../../domain/CursoCodigo";
import { CursoId } from "../../domain/CursoId";
import { CursoRepository } from "../../domain/CursoRepository";


export class CursoCreate{
    constructor( private repository: CursoRepository){
   
    }

    async run(
        id:string,
        cedula:string,
        codigo:string
    ):Promise<void>{
        const curso = new Curso(
            new CursoId(id),
            new CursoCedula(cedula),
            new CursoCodigo(codigo)
        );
        return this.repository.create(curso)
    }
}