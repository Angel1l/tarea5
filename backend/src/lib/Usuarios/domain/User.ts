import { UserDireccion } from "./UserDireccion"
import { UserId } from "./UserId"
import { UserName } from "./UserName"
import { UserLastName } from "./UserLastName"



export class User {
    id: UserId
    name: UserName
    direccion: UserDireccion 
    lastname:UserLastName

    constructor (id:UserId, name:UserName, direccion:UserDireccion, lastname : UserLastName){
        this.id=id
        this.name = name
        this.direccion=direccion
        this.lastname = lastname
    }

    public toPlainObject(){
        return{
            id:this.id.value,
            name:this.name.value,
            direccion:this.direccion.value,
            lastname:this.lastname.value,
        }
    }
   
}




