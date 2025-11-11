import { Deca } from "./Deca";
import { DecaCedu } from "./DecaCedu";

export interface DecaRepository{
    create (doc:Deca ): Promise <void>;
    getAll() :Promise<Deca []>;
    getOneById(id:DecaCedu): Promise<Deca |null>
    edit(doc:Deca):Promise<void>;
    delete(id:DecaCedu):Promise<void>
}