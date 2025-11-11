import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { FacultadRepository } from "../../domain/FacultadRepository";
import { TypeOrmFacultadEntity } from "./TypeOrmFacultadEntity";
import { Facultad } from "../../domain/Facultad";
import { FacultadNumero } from "../../domain/FacultadNumero";
import { FacultadNombre } from "../../domain/FacultadNombre";
import { FacultadUbicacion } from "../../domain/FacultadUbicacion";
import { FacultadCedula } from "../../domain/FacultadCedula";



export class TypeOrmFacultadRepository implements FacultadRepository {
   constructor(
      @InjectRepository(TypeOrmFacultadEntity) private readonly repository: Repository<TypeOrmFacultadEntity>){
         
      }
      private mapDomain(a:TypeOrmFacultadEntity){
         return new Facultad(
            new FacultadNumero(a.numero),
            new FacultadNombre(a.nombre),
            new FacultadUbicacion(a.ubicacion),
            new FacultadCedula(a.cedula)
         )
      }
      async getAll():Promise<Facultad[]> {
         const facultades = await this.repository.find();
         return facultades.map(u=> this.mapDomain(u)) 
      }

      async getOneById(numero:FacultadNumero):Promise<Facultad|null> {
         const facultad = await this.repository.findOne({
            where:{
               numero: numero.value,
            }
         });
         if(!facultad) return null;
         return this.mapDomain(facultad)
      }

      async edit(facultad: Facultad): Promise<void> {
         await this.repository.update(facultad.numero.value,{
            nombre: facultad.nombre.value,
            ubicacion: facultad.ubicacion.value,
            cedula: facultad.cedula.value
         })
      }
      async create(facultad: Facultad): Promise<void> {
         await this.repository.save({            
            nombre: facultad.nombre.value,
            ubicacion: facultad.ubicacion.value,
            cedula: facultad.cedula.value
         })
      }
      async delete(numero: FacultadNumero): Promise<void> {
         await this.repository.delete(numero.value)
      }
}