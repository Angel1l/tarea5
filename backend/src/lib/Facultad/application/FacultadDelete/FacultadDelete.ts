import { FacultadNumero } from "../../domain/FacultadNumero";
import { FacultadRepository } from "../../domain/FacultadRepository";

export class FacultadDelete{
    constructor(private repository:FacultadRepository){}

    async run(numero:string):Promise<void>{
        await this.repository.delete(new FacultadNumero(numero))
    }
}