import { Inscripcion } from "../domain/Inscripcion";
import { InscripcionNro } from "../domain/InscripcionNro";
import { InscripcionRepository } from "../domain/InscripcionRepository";


export class InscripcionInMemory implements InscripcionRepository {
  private inscripciones: Inscripcion[] = [];

  async create(inscripcion: Inscripcion): Promise<void> {
    this.inscripciones.push(inscripcion);
  }
  async getAll(): Promise<Inscripcion[]> {
    return this.inscripciones;
  }
  async getOneById(id: InscripcionNro): Promise<Inscripcion | null> {
    return this.inscripciones.find((insc) => insc.Nro_Inscripcion.value === id.value) || null;
  }
  async edit(inscripciones: Inscripcion): Promise<void> {
    const index = this.inscripciones.findIndex((u) => u.Nro_Inscripcion.value === inscripciones.Nro_Inscripcion.value);
    this.inscripciones[index] = inscripciones;
  }
  async delete(id: InscripcionNro): Promise<void> {
    this.inscripciones = this.inscripciones.filter((insc) => insc.Nro_Inscripcion.value != id.value);
  }
}
