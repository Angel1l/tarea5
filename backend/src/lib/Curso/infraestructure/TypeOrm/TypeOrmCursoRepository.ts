import { CursoRepository} from "../../domain/CursoRepository";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { TypeOrmCursoEntity } from "./TypeOrmCursoEntity";
import { Curso } from "../../domain/Curso";
import { CursoId } from "../../domain/CursoId";
import { CursoCedula } from "../../domain/CursoCedula";
import { CursoCodigo } from "../../domain/CursoCodigo";


export class TypeOrmCursoRepository implements CursoRepository {
   constructor(
      @InjectRepository(TypeOrmCursoEntity) private readonly repository: Repository<TypeOrmCursoEntity>){
         
      }
      private mapDomain(u:TypeOrmCursoEntity){
         return new Curso(
            new CursoId(u.id),
            new CursoCedula(u.cedula),
            new CursoCodigo(u.codigo)
         )
      }
      async getAll():Promise<Curso[]> {
         const cursos = await this.repository.find();
         return cursos.map(u=> this.mapDomain(u)) 
      }

      async getOneById(id:CursoId):Promise<Curso|null> {
         const curso = await this.repository.findOne({
            where:{
               id: id.value,
            }
         });
         if(!curso) return null;
         return this.mapDomain(curso)
      }

      async edit(curso: Curso): Promise<void> {
         await this.repository.update(curso.id.value,{
            cedula: curso.cedula.value,
            codigo: curso.codigo.value
         })
      }
      async create(curso: Curso): Promise<void> {
         await this.repository.save({            
            cedula: curso.cedula.value,
            codigo: curso.codigo.value
         })
      }
      async delete(id: CursoId): Promise<void> {
         await this.repository.delete(id.value)
      }
}