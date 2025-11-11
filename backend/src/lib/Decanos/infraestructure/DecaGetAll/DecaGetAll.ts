import { Deca } from "../../domain/Deca";
import { DecaRepository } from "../../domain/DecaRepository";

export class DecaGetAll{
    constructor(private repository: DecaRepository){}

    async run():Promise<Deca[]>{
        return this.repository.getAll()
    }
}