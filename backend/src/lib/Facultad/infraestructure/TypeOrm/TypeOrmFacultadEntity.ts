import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity('facultades')
export class TypeOrmFacultadEntity{
   @PrimaryGeneratedColumn()
   numero:string

   @Column()
   nombre:string

   @Column()
   ubicacion:string

   @Column()
   cedula:string 
}