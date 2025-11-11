import { InscripcionNro } from "../../domain/InscripcionNro";
import { InscripcionRepository } from "../../domain/InscripcionRepository";



export class InscripcionDelete{
    constructor(private repository:InscripcionRepository){}

    async run(id:string):Promise<void>{
        await this.repository.delete(new InscripcionNro(id))
    }
}