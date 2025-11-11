import { IsDate, IsEmail, IsNumber, IsString, Length } from "class-validator"

export class Create{
    @IsString()
    name:string
    @IsString()
    lastname:string
    @IsString()
    celular:string
}

export class FindOneParams{
    @IsString()
    @Length(1,255)
    cedula:string
}

export class edit{
    @IsString()
    @Length(1,225)
    cedula:string
    @IsString()
    name:string
    @IsString()
    lastname:string
    @IsString()
    celular:string
}