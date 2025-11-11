import { IsString, Length, } from "class-validator";

export class Create{      
   @IsString()
   nombre:string
  
   @IsString()
   Nro_Creditos:string
}

export class FindOneParams{
   @IsString()
   @Length(1,255)
   codigo:string
}

export class Edit{   
   @IsString()
   nombre:string
   
   @IsString()
   Nro_Creditos:string
}