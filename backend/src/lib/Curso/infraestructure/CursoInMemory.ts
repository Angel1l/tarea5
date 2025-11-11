import { Curso } from "../domain/Curso";
import { CursoId } from "../domain/CursoId";
import { CursoRepository } from "../domain/CursoRepository";


export class CursoInMemory implements CursoRepository {
  private cursos: Curso[] = [];

  async create(curso: Curso): Promise<void> {
    this.cursos.push(curso);
  }
  async getAll(): Promise<Curso[]> {
    return this.cursos;
  }
  async getOneById(id: CursoId): Promise<Curso | null> {
    return this.cursos.find((curso) => curso.id.value === id.value) || null;
  }
  async edit(curso: Curso): Promise<void> {
    const index = this.cursos.findIndex((u) => u.id.value === curso.id.value);
    this.cursos[index] = curso;
  }
  async delete(id: CursoId): Promise<void> {
    this.cursos = this.cursos.filter((curso) => curso.id.value != id.value);
  }
}
