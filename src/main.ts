import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { FindRelationsNotFoundError } from 'typeorm';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  //app.useGlobalPipes(new ValidationPipe());//Esta linea se toma de la documentacion de nets.js
  app.useGlobalPipes(new ValidationPipe({forbidUnknownValues:false}));
  //await app.listen(process.env.PORT ?? 3000);
  //await app.listen(3000, '10.40.9.142' || 'localhost');
  await app.listen(3000,'0.0.0.0' /*'10.40.9.142'*/);
}
bootstrap();
