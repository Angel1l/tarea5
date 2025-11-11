
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { InscripcionRepository } from "../../domain/InscripcionRepository";
import { TypeOrmInscripcionEntity } from "./TypeOrmInscripcionEntity";
import { Inscripcion } from "../../domain/Inscripcion";
import { InscripcionNro } from "../../domain/InscripcionNro";
import { InscripcionCodigo } from "../../domain/InscripcionCodigo";
import { InscripcionNroId } from "../../domain/InscripcionNroId";
import { InscripcionPeriodo } from "../../domain/InscripcionPeriodo";


export class TypeOrmInscripcionRepository implements InscripcionRepository {
   constructor(
      @InjectRepository(TypeOrmInscripcionEntity) private readonly repository: Repository<TypeOrmInscripcionEntity>){
         
      }
      private mapDomain(u:TypeOrmInscripcionEntity){
         return new Inscripcion(
            new InscripcionNro(u.Nro_Inscripcion),
            new InscripcionCodigo(u.codigo),
            new InscripcionNroId(u.Nro_ID),
            new InscripcionPeriodo(u.periodo)
         )
      }
      async getAll():Promise<Inscripcion[]> {
         const inscripciones = await this.repository.find();
         return inscripciones.map(u=> this.mapDomain(u)) 
      }

      async getOneById(id:InscripcionNro):Promise<Inscripcion|null> {
         const inscripcion = await this.repository.findOne({
            where:{
               Nro_Inscripcion: id.value,
            }
         });
         if(!inscripcion) return null;
         return this.mapDomain(inscripcion)
      }

      async edit(inscripcion: Inscripcion): Promise<void> {
         await this.repository.update(inscripcion.Nro_Inscripcion.value,{
            codigo: inscripcion.codigo.value,
            Nro_ID: inscripcion.Nro_ID.value,
            periodo: inscripcion.periodo.value
         })
      }
      async create(inscripcion: Inscripcion): Promise<void> {
         await this.repository.save({            
            codigo: inscripcion.codigo.value,
            Nro_ID: inscripcion.Nro_ID.value,
            periodo: inscripcion.periodo.value
         })
      }
      async delete(id: InscripcionNro): Promise<void> {
         await this.repository.delete(id.value)
      }
}