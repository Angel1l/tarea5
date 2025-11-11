import { AsignaturaRepository } from "../domain/AsignaturaRepository";
import { Asignaturas } from "../domain/Asignaturas";
import { AsignaturasCodigo } from "../domain/AsignaturasCodigo";


export class AsignaturaInMemory implements AsignaturaRepository {
  private asignaturas: Asignaturas[] = [];

  async create(asignatura: Asignaturas): Promise<void> {
    this.asignaturas.push(asignatura);
  }
  async getAll(): Promise<Asignaturas[]> {
    return this.asignaturas;
  }
  async getOneById(codigo:AsignaturasCodigo): Promise<Asignaturas | null> {
    return this.asignaturas.find((asig) => asig.codigo.value === codigo.value) || null;
  }
  async edit(asignatura: Asignaturas): Promise<void> {
    const index = this.asignaturas.findIndex((u) => u.codigo.value === asignatura.codigo.value);
    this.asignaturas[index] = asignatura;
  }
  async delete(codigo: AsignaturasCodigo): Promise<void> {
    this.asignaturas = this.asignaturas.filter((asig) => asig.codigo.value != codigo.value);
  }
}
