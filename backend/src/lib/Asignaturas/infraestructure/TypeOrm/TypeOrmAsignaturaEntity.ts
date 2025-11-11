import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity('asignaturas')
export class TypeOrmAsignaturaEntity{
   @PrimaryGeneratedColumn()
   codigo:string

   @Column()
   nombre:string

   @Column()
   Nro_Creditos:string  
}