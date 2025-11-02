// import { TypeOrmModule } from '@nestjs/typeorm';
// import { Jwt } from './../../node_modules/@types/jsonwebtoken/index.d';
// import { Module } from '@nestjs/common';
// import { AuthController } from './auth.controller';
// import { Type } from 'class-transformer';
// import { User } from 'src/users/users.entity';

// @Module({
//   imports :[TypeOrmModule.forFeature([User])],
//   controllers: [AuthController]
// })
// export class AuthModule {}


import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { User } from 'src/users/users.entity';
import { RolesService } from 'src/roles/roles.service';
import { JwtStrategy } from 'src/jwt/jwt.strategy';
import { jwtConstants } from 'src/jwt/jwt.constants';
import { Rol } from 'src/roles/rol.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([User,Rol]),
    JwtModule.register({
      secret: jwtConstants.secret, // ideal moverlo a .env
      signOptions: { expiresIn: '1h' },
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService,RolesService,JwtStrategy],
  exports: [AuthService], // solo si lo necesitas en otros módulos
})
export class AuthModule {}
