import { Facultad } from "../../domain/Facultad";
import { FacultadRepository } from "../../domain/FacultadRepository";

export class FacultadGetAll{
    constructor(private repository:FacultadRepository){}

    async run():Promise<Facultad[]>{
       return this.repository.getAll()
    }
}