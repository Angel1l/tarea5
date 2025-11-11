import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity('Decanos')
export class TypeOrmDecaEntity{
    @PrimaryGeneratedColumn()
    cedula:string

    @Column()
    name:string

    @Column()
    lastname:string
    
    @Column()
    celular:string

}
