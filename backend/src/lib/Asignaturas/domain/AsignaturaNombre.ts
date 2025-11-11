export class AsignaturaNombre{
    value:string

    constructor(value:string){
        this.value = value;
        this.validar()
    }

    private validar(){
        if(this.value.length<3){
            throw new Error("Nombre de usuario es menor de 3 caracteres")
        }
    }
}