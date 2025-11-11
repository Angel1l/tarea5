import { Module } from '@nestjs/common';
import { UserModule } from './lib/Usuarios/infraestructure/nestjs/user.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmUserEntity } from './lib/Usuarios/infraestructure/TypeOrm/TypeOrmUserEnity';
import { TypeOrmDocEntity } from './lib/Docentes1/infraestructure/TypeOrm/TypeOrmDocEnity';
import { TypeOrmDecaEntity } from './lib/Decanos/infraestructure/TypeOrm/TypeOrmDecaEnity';
import { DocModule } from './lib/Docentes1/infraestructure/nestjs/doc.module';
import { DecaModule } from './lib/Decanos/infraestructure/nestjs/deca.module';
import { TypeOrmAsignaturaEntity } from './lib/Asignaturas/infraestructure/TypeOrm/TypeOrmAsignaturaEntity';
import { TypeOrmCursoEntity } from './lib/Curso/infraestructure/TypeOrm/TypeOrmCursoEntity';
import { TypeOrmFacultadEntity } from './lib/Facultad/infraestructure/TypeOrm/TypeOrmFacultadEntity';
import { TypeOrmInscripcionEntity } from './lib/Inscripcion/infraestructure/TypeOrm/TypeOrmInscripcionEntity';
import { CursoModule } from './lib/Curso/infraestructure/nestjs/curso.module';
import { FacultadModule } from './lib/Facultad/infraestructure/nestjs/facultad.module';
import { AsignaturaModule } from './lib/Asignaturas/infraestructure/nestjs/asignatura.module';
import { InscripcionModule } from './lib/Inscripcion/infraestructure/nestjs/inscripcion.module';

@Module({
  imports: [
    ConfigModule.forRoot(),
      TypeOrmModule.forRoot({
        type: 'postgres',
        url:'postgresql://postgres.zfqwzuttkkslnrscvdzj:JXECE723LR6cFz@aws-1-us-east-2.pooler.supabase.com:6543/postgres?pgbouncer=true',
        //url:process.env.DATABASE_URL,
        entities: [TypeOrmUserEntity, TypeOrmDocEntity, TypeOrmDecaEntity, TypeOrmAsignaturaEntity,TypeOrmCursoEntity,TypeOrmFacultadEntity,TypeOrmInscripcionEntity],
        synchronize: true,
      }),
      UserModule,
      DocModule,
      DecaModule,
      CursoModule,
      FacultadModule,
      AsignaturaModule,
      InscripcionModule],
    controllers: [],
    providers: [],
  })
export class AppModule {}
