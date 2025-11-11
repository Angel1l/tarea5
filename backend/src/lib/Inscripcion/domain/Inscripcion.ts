
import {InscripcionNro } from "./InscripcionNro"
import { InscripcionPeriodo } from "./InscripcionPeriodo"
import { InscripcionNroId } from "./InscripcionNroId"
import { InscripcionCodigo } from "./InscripcionCodigo"

export class Inscripcion{
    Nro_Inscripcion: InscripcionNro
    codigo: InscripcionCodigo
    Nro_ID: InscripcionNroId
    periodo: InscripcionPeriodo
   

    constructor(Nro_Inscripcion:InscripcionNro, codigo:InscripcionCodigo, Nro_ID:InscripcionNroId, periodo:InscripcionPeriodo){
        this.Nro_Inscripcion = Nro_Inscripcion
        this.codigo= codigo
        this.Nro_ID = Nro_ID
        this.periodo = periodo      
    }
    public toPlainObject(){
        return {
            Nro_Inscripcion: this.Nro_Inscripcion.value,
            codigo: this.codigo.value,
            Nro_ID: this.Nro_ID.value,
            periodo: this.periodo.value
        }
    }

}