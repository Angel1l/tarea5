import { CursoId } from "../../domain/CursoId";
import { CursoRepository } from "../../domain/CursoRepository";


export class CursoDelete{
    constructor(private repository:CursoRepository){}

    async run(id:string):Promise<void>{
        await this.repository.delete(new CursoId(id))
    }
}