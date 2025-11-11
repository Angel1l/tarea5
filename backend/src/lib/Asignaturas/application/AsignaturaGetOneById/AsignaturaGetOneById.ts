import { AsignaturaRepository } from "../../domain/AsignaturaRepository";
import { Asignaturas } from "../../domain/Asignaturas";
import { AsignaturasCodigo } from "../../domain/AsignaturasCodigo";
import { AsignaturasErrorValue } from "../../domain/AsignaturasErrorValue";


export class AsignaturaGetOneById{
    constructor(private repository:AsignaturaRepository){}

    async run(codigo:string):Promise<Asignaturas>{
        const asignatura = await this.repository.getOneById(new AsignaturasCodigo(codigo));
       if(!asignatura) throw new AsignaturasErrorValue("Asignatura no encontrado")
       return asignatura 
    }
}