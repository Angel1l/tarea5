export class DecaCel{
    value: string;

    constructor(value:string){
        this.value = value;
        this.validar()
    }

    private validar(){
        if (this.value.length>16){
            throw new Error ( "el numero ya existe")
        }
    }
}