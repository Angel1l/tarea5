import { Facultad } from "./Facultad";
import { FacultadNumero } from "./FacultadNumero";

export interface FacultadRepository{
      create(asig:Facultad): Promise <void>;
      getAll(): Promise <Facultad[]>;
      getOneById(codigo:FacultadNumero): Promise<Facultad|null>;
      edit(asig:Facultad): Promise<void>;  
      create(asig:Facultad): Promise <void>
      delete(codigo:FacultadNumero): Promise<void>;
}