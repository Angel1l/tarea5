import { IsString, Length, } from "class-validator";

export class Create{      
   @IsString()
   cedula:string

   @IsString()
   codigo:string
}

export class FindOneParams{
   @IsString()
   @Length(1,255)
   id:string
}

export class Edit{   
   @IsString()
   cedula:string
  
   @IsString()
   codigo:string
}