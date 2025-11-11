import { AsignaturaNombre } from "./AsignaturaNombre"
import { AsignaturasCodigo } from "./AsignaturasCodigo"
import { AsignaturaNroCredito } from "./AsignaturasNroCredito"



export class Asignaturas{
    codigo: AsignaturasCodigo
    nombre: AsignaturaNombre
    Nro_Creditos: AsignaturaNroCredito
   

    constructor(codigo:AsignaturasCodigo, nombre:AsignaturaNombre, Nro_Creditos:AsignaturaNroCredito){
        this.codigo = codigo
        this.nombre = nombre
        this.Nro_Creditos = Nro_Creditos
       
    }

    public toPlainObject(){
        return {
            id: this.codigo.value,
            nombre: this.nombre.value,
            Nro_Creditos: this.Nro_Creditos.value
        }
    }

}