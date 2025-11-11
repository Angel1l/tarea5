import { Inscripcion } from "../../domain/Inscripcion";
import { InscripcionCodigo } from "../../domain/InscripcionCodigo";
import { InscripcionNro } from "../../domain/InscripcionNro";
import { InscripcionNroId } from "../../domain/InscripcionNroId";
import { InscripcionPeriodo } from "../../domain/InscripcionPeriodo";
import { InscripcionRepository } from "../../domain/InscripcionRepository";


export class InscripcionCreate{
    constructor( private repository: InscripcionRepository){
   
    }

    async run(
        Nro_Inscripcion:string,
        codigo:string,
        Nro_ID:string,
        periodo:string
    ):Promise<void>{
        const inscripcion = new Inscripcion(
            new InscripcionNro(Nro_Inscripcion),
            new InscripcionCodigo(codigo),
            new InscripcionNroId(Nro_ID),
            new InscripcionPeriodo(periodo)
        );
        return this.repository.create(inscripcion)
    }
}