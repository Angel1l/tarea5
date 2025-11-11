import { IsDate, IsEmail, IsNumber, IsString, Length } from "class-validator"

export class Create{
    @IsString()
    name:string
    @IsString()
    lastname:string
    @IsString()
    titulo:string
    @IsString()
    numero:string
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
    titulo:string
    @IsString()
    numero:string
}