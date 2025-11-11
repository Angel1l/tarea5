import { IsDate, IsEmail, IsString, Length } from "class-validator"

export class Create{
    @IsString()
    @Length(1,225)
    id:string
    @IsString()
    name:string
    @IsString()
    lastname:string
    @IsString()
    direccion:string
}

export class FindOneParams{
    @IsString()
    @Length(1,255)
    id:string
}

export class edit{
    @IsString()
    @Length(1,225)
    id:string
    @IsString()
    name:string
    @IsString()
    lastname:string
    @IsString()
    direccion:string
}