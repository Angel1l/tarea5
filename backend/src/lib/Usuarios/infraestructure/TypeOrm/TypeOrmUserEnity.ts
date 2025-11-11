import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity('estudiantes')
export class TypeOrmUserEntity{
    @PrimaryGeneratedColumn()
    id:string

    @Column()
    name:string

    @Column()
    direccion:string

    @Column()
    lastname:string

}
