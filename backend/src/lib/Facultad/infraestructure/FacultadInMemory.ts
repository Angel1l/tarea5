import { Facultad } from "../domain/Facultad";
import { FacultadNumero } from "../domain/FacultadNumero";
import { FacultadRepository } from "../domain/FacultadRepository";

export class FacultadInMemory implements FacultadRepository {
  private facultades: Facultad[] = [];

  async create(facultad: Facultad): Promise<void> {
    this.facultades.push(facultad);
  }
  async getAll(): Promise<Facultad[]> {
    return this.facultades;
  }
  async getOneById(numero:FacultadNumero): Promise<Facultad | null> {
    return this.facultades.find((facu) => facu.numero.value === numero.value) || null;
  }
  async edit(facultad: Facultad): Promise<void> {
    const index = this.facultades.findIndex((u) => u.numero.value === facultad.numero.value);
    this.facultades[index] = facultad;
  }
  async delete(numero: FacultadNumero): Promise<void> {
    this.facultades = this.facultades.filter((facu) => facu.numero.value != numero.value);
  }
}
