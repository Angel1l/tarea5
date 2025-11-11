import { DecaCedu } from "./DecaCedu"
import { DecaName } from "./DecaName"
import { DecaLastName } from "./DecaLastName"
import { DecaCel } from "./DecaCel"



export class Deca {
    cedula: DecaCedu 
    name: DecaName
    lastname:DecaLastName
    celular:DecaCel

    constructor (cedula:DecaCedu,name:DecaName, lastname : DecaLastName, celular: DecaCel){
    
        this.cedula=cedula
        this.name = name
        this.lastname = lastname
        this.celular = celular
    }

    public toPlainObject(){
        return{
            cedula:this.cedula.value,
            name:this.name.value,
            lastname:this.lastname.value,
            celular:this.celular.value
        }
    }
   
}




