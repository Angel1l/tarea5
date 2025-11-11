import { DecaCedu } from "../../domain/DecaCedu";
import { DecaRepository } from "../../domain/DecaRepository";

export class DecaDelete{
    constructor(private repository: DecaRepository){}

    async run(id:string):Promise<void>{
        await this.repository.delete(new DecaCedu(id))
    }
}