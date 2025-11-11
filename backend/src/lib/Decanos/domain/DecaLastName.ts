export class DecaLastName{
    value: string;

    constructor(value:string){
        this.value = value;
        this.validar()
    }

    private validar(){
        if (this.value.length>16){
            throw new Error ( "Tu apellido es muy corto")
        }
    }
}