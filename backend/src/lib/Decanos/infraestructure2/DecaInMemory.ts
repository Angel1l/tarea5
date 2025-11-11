import { Deca } from "../domain/Deca";
import { DecaCedu } from "../domain/DecaCedu";
import { DecaRepository } from "../domain/DecaRepository";

export class DocInMemory implements DecaRepository{
    private decas: Deca[] = [];

    async create(deca: Deca): Promise<void> {
         this.decas.push(deca)
    }

    async getAll(): Promise<Deca[]> {
        return  this.decas;
    }

    async getOneById(id: DecaCedu): Promise<Deca | null> {
        return this.decas.find((deca) =>deca.cedula.value === id.value) || null
    }

    async edit(deca: Deca): Promise<void> {
        const index = this.decas.findIndex((u)=>u.cedula.value == deca.cedula.value);
        this.decas[index] = deca;
    }
    async delete(id: DecaCedu): Promise<void> {
        this.decas = this.decas.filter((deca)=>deca.cedula.value != id.value)
    }
}