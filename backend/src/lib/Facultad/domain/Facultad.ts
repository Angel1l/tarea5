import { FacultadCedula } from "./FacultadCedula"
import { FacultadNombre } from "./FacultadNombre"
import { FacultadNumero } from "./FacultadNumero"
import { FacultadUbicacion } from "./FacultadUbicacion"

export class Facultad{
    numero: FacultadNumero
    nombre: FacultadNombre
    ubicacion: FacultadUbicacion
    cedula: FacultadCedula
   

    constructor(numero:FacultadNumero, nombre:FacultadNombre, ubicacion:FacultadUbicacion, cedula:FacultadCedula){
        this.numero = numero
        this.nombre = nombre
        this.ubicacion = ubicacion
        this.cedula = cedula
       
    }

    public toPlainObject(){
        return {
            numero: this.numero.value,
            nombre: this.nombre.value,
            ubicacion: this.ubicacion.value,
            cedula: this.cedula.value
        }
    }

}