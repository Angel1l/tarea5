import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity('cursos')
export class TypeOrmCursoEntity{
   @PrimaryGeneratedColumn()
   id:string

   @Column()
   cedula:string

   @Column()
   codigo:string
 
}