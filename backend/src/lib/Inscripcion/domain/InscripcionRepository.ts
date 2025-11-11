import { Inscripcion } from "./Inscripcion";
import { InscripcionNro } from "./InscripcionNro";


export interface InscripcionRepository{
      create(insc:Inscripcion): Promise <void>;
      getAll(): Promise <Inscripcion[]>;
      getOneById(id:InscripcionNro): Promise<Inscripcion|null>;
      edit(insc:Inscripcion): Promise<void>;  
      create(insc:Inscripcion): Promise <void>
      delete(id:InscripcionNro): Promise<void>;
}