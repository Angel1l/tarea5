import { Deca } from "../../domain/Deca";
import { DecaCedu } from "../../domain/DecaCedu";
import { DecaName } from "../../domain/DecaName";
import { DecaLastName } from "../../domain/DecaLastName";
import { DecaRepository } from "../../domain/DecaRepository";
import { DecaCel } from "../../domain/DecaCel";

export class DecaCreate {
    constructor (private repository: DecaRepository ){

    }

    async run(
        cedula:string,
        name:string,
        lastname:string,
        celular: string

    ):Promise<void>{
        const user = new Deca(
            new DecaCedu(cedula),
            new DecaName(name),
            new DecaLastName(lastname),
            new DecaCel(celular)
        );
        return this.repository.create(user)
    }

}