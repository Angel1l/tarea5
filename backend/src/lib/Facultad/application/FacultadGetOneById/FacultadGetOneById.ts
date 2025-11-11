import { Facultad } from "../../domain/Facultad";
import { FacultadErrorValue } from "../../domain/FacultadErrorValue";
import { FacultadNumero } from "../../domain/FacultadNumero";
import { FacultadRepository } from "../../domain/FacultadRepository";

export class FacultadGetOneById{
    constructor(private repository:FacultadRepository){}

    async run(numero:string):Promise<Facultad>{
        const facultad = await this.repository.getOneById(new FacultadNumero(numero));
       if(!facultad) throw new FacultadErrorValue("Facultad no encontrado")
       return facultad 
    }
}