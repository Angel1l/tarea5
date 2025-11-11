import { Deca } from "../../domain/Deca";
import { DecaErrorValue } from "../../domain/DecaErrorValue";
import { DecaCedu } from "../../domain/DecaCedu";
import { DecaRepository } from "../../domain/DecaRepository";

export class DecaGetOneById{
    constructor(private repository: DecaRepository){}

    async run(cedula:string):Promise<Deca>{
        const user  = await this.repository.getOneById(new DecaCedu(cedula));
        if (!user) throw new DecaErrorValue ("Usuario no encontrado");

        return user
        
    }
}