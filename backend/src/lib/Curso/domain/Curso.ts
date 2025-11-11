import { CursoCedula } from "./CursoCedula"
import { CursoCodigo } from "./CursoCodigo"
import { CursoId } from "./CursoId"


export class Curso{
    id: CursoId
    cedula: CursoCedula
    codigo: CursoCodigo


    constructor(id:CursoId, cedula:CursoCedula, codigo:CursoCodigo){
        this.id = id
        this.cedula = cedula
        this.codigo = codigo
    }

    public toPlainObject(){
        return {
            id: this.id.value,
            cedula: this.cedula.value,
            codigo: this.codigo.value,
            
        }
    }

}