import { Asignaturas } from "./Asignaturas";
import { AsignaturasCodigo } from "./AsignaturasCodigo";


export interface AsignaturaRepository{
      create(asig:Asignaturas): Promise <void>;
      getAll(): Promise <Asignaturas[]>;
      getOneById(codigo:AsignaturasCodigo): Promise<Asignaturas|null>;
      edit(asig:Asignaturas): Promise<void>;  
      create(asig:Asignaturas): Promise <void>
      delete(codigo:AsignaturasCodigo): Promise<void>;
}