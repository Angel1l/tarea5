import { AsignaturaNombre } from "../../domain/AsignaturaNombre";
import { AsignaturaRepository } from "../../domain/AsignaturaRepository";
import { Asignaturas } from "../../domain/Asignaturas";
import { AsignaturasCodigo } from "../../domain/AsignaturasCodigo";
import { AsignaturaNroCredito } from "../../domain/AsignaturasNroCredito";

export class AsignaturaCreate{
    constructor( private repository: AsignaturaRepository){
   
    }

    async run(
        codigo:string,
        nombre:string,
        Nro_Creditos:string
    ):Promise<void>{
        const asignatura = new Asignaturas(
            new AsignaturasCodigo(codigo),
            new AsignaturaNombre(nombre),
            new AsignaturaNroCredito(Nro_Creditos)
        );
        return this.repository.create(asignatura)
    }
}