import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity('inscripciones')
export class TypeOrmInscripcionEntity{
   @PrimaryGeneratedColumn()
   Nro_Inscripcion:string

   @Column()
   codigo:string

   @Column()
   Nro_ID:string
   
   @Column()
   periodo:string

   
}