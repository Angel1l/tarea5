export class InscripcionNro{
    value:string
    constructor(value:string){
        this.value = value;
        this.validar()
    }
    private validar(){
        if(this.value.length<5){
            throw new Error("Id de producto menor a 5 digitos")
        }
    }
}