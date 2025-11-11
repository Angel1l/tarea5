import { Inscripcion } from "../../domain/Inscripcion";
import { InscripcionRepository } from "../../domain/InscripcionRepository";


export class InscripcionGetAll{
    constructor(private repository:InscripcionRepository){}

    async run():Promise<Inscripcion[]>{
       return this.repository.getAll()
    }
}