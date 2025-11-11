import { IsString, Length, } from "class-validator";

export class Create{      
   @IsString()
   nombre:string
  
   @IsString()
   ubicacion:string
   @IsString()
   cedula:string
}

export class FindOneParams{
   @IsString()
   @Length(1,255)
   numero:string
}

export class Edit{   
   @IsString()
   nombre:string
   @IsString()
   ubicacion:string
   @IsString()
   cedula:string
}