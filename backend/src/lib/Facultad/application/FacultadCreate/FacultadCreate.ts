import { Facultad } from "../../domain/Facultad";
import { FacultadCedula } from "../../domain/FacultadCedula";
import { FacultadNombre } from "../../domain/FacultadNombre";
import { FacultadNumero } from "../../domain/FacultadNumero";
import { FacultadRepository } from "../../domain/FacultadRepository";
import { FacultadUbicacion } from "../../domain/FacultadUbicacion";


export class FacultadCreate{
    constructor( private repository: FacultadRepository){
   
    }

    async run(
        numero:string,
        nombre:string,
        ubicacion:string,
        cedula: string
    ):Promise<void>{
        const facultad = new Facultad(
            new FacultadNumero(numero),
            new FacultadNombre(nombre),
            new FacultadUbicacion(ubicacion),
            new FacultadCedula(cedula)
        );
        return this.repository.create(facultad)
    }
}