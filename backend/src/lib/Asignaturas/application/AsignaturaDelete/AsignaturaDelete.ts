import { AsignaturaRepository } from "../../domain/AsignaturaRepository";
import { AsignaturasCodigo } from "../../domain/AsignaturasCodigo";


export class AsignaturaDelete{
    constructor(private repository:AsignaturaRepository){}

    async run(codigo:string):Promise<void>{
        await this.repository.delete(new AsignaturasCodigo(codigo))
    }
}