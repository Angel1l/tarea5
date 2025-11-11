import { Inscripcion } from "../../domain/Inscripcion";
import { InscripcionErrorValue } from "../../domain/InscripcionErrorValue";
import { InscripcionNro } from "../../domain/InscripcionNro";
import { InscripcionRepository } from "../../domain/InscripcionRepository";


export class InscripcionGetOneById{
    constructor(private repository:InscripcionRepository){}

    async run(id:string):Promise<Inscripcion>{
       const inscripcion = await this.repository.getOneById(new InscripcionNro(id));
       if(!inscripcion) throw new InscripcionErrorValue("Inscripción no encontrado")
       return inscripcion 
    }
}