import { DocTitu } from "./DocTitu"
import { DocId } from "./DocId"
import { DocName } from "./DocName"
import { DocLastName } from "./DocLastName"
import { DocNum } from "./DocNum"



export class Doc {
    id: DocId
    name: DocName
    lastname:DocLastName
    titulo: DocTitu 
    numero:DocNum

    constructor (id:DocId, name:DocName, lastname : DocLastName,titulo:DocTitu,numero: DocNum){
        this.id =id
        this.name = name
        this.lastname = lastname
        this.titulo=titulo
        this.numero = numero
    }

    public toPlainObject(){
        return{
            id:this.id.value,
            name:this.name.value,
            lastname:this.lastname.value,
            titulo:this.titulo.value,
            numero:this.numero.value
        }
    }
   
}




