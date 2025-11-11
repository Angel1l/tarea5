import { AsignaturaRepository } from "../../domain/AsignaturaRepository";
import { Asignaturas } from "../../domain/Asignaturas";


export class AsignaturaGetAll{
    constructor(private repository:AsignaturaRepository){}

    async run():Promise<Asignaturas[]>{
       return this.repository.getAll()
    }
}