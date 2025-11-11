import { IsString, Length, } from "class-validator";

export class Create{      
   @IsString()
   codigo:string
   @IsString()
   Nro_ID:string
   @IsString()
   periodo:string
}

export class FindOneParams{
   @IsString()
   @Length(1,255)
   Nro_Inscripcion:string
}

export class Edit{   
   @IsString()
   codigo:string
   @IsString()
   Nro_ID:string
   @IsString()
   periodo:string
}