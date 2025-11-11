import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity('Docentes')
export class TypeOrmDocEntity{
    @PrimaryGeneratedColumn()
    id:string

    @Column()
    name:string

    @Column()
    lastname:string
    
    @Column()
    titulo:string

    @Column()
    numero:string
}
