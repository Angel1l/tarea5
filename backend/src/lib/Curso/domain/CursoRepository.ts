import { Curso } from "./Curso";
import { CursoId } from "./CursoId";


export interface CursoRepository{
      create(curso:Curso): Promise <void>;
      getAll(): Promise <Curso[]>;
      getOneById(id:CursoId): Promise<Curso|null>;
      edit(curso:Curso): Promise<void>;  
      create(curso:Curso): Promise <void>
      delete(id:CursoId): Promise<void>;
}