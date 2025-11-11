import { InjectRepository } from "@nestjs/typeorm";
import { AsignaturaRepository } from "../../domain/AsignaturaRepository";
import { TypeOrmAsignaturaEntity } from "./TypeOrmAsignaturaEntity";
import { Repository } from "typeorm";
import { Asignaturas } from "../../domain/Asignaturas";
import { AsignaturasCodigo } from "../../domain/AsignaturasCodigo";
import { AsignaturaNombre } from "../../domain/AsignaturaNombre";
import { AsignaturaNroCredito } from "../../domain/AsignaturasNroCredito";


export class TypeOrmAsignaturaRepository implements AsignaturaRepository {
   constructor(
      @InjectRepository(TypeOrmAsignaturaEntity) private readonly repository: Repository<TypeOrmAsignaturaEntity>){
         
      }
      private mapDomain(a:TypeOrmAsignaturaEntity){
         return new Asignaturas(
            new AsignaturasCodigo(a.codigo),
            new AsignaturaNombre(a.nombre),
            new AsignaturaNroCredito(a.Nro_Creditos)
         )
      }
      async getAll():Promise<Asignaturas[]> {
         const asignaturas = await this.repository.find();
         return asignaturas.map(u=> this.mapDomain(u)) 
      }

      async getOneById(codigo:AsignaturasCodigo):Promise<Asignaturas|null> {
         const asignatura = await this.repository.findOne({
            where:{
               codigo: codigo.value,
            }
         });
         if(!asignatura) return null;
         return this.mapDomain(asignatura)
      }

      async edit(asignatura: Asignaturas): Promise<void> {
         await this.repository.update(asignatura.codigo.value,{
            nombre: asignatura.nombre.value,
            Nro_Creditos: asignatura.Nro_Creditos.value
         })
      }
      async create(asignatura: Asignaturas): Promise<void> {
         await this.repository.save({            
            nombre: asignatura.nombre.value,
            Nro_Creditos: asignatura.Nro_Creditos.value
         })
      }
      async delete(codigo: AsignaturasCodigo): Promise<void> {
         await this.repository.delete(codigo.value)
      }
}