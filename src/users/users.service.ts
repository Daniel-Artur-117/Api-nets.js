import { Reflector } from '@nestjs/core';
import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './users.entity';
import { Repository } from 'typeorm';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
//Aqui creamos todas las peticiones utilizando inyección de dependencias
//También creamos las operaciones //Crear, obtener por id, etc...
@Injectable()
export class UsersService {

    constructor(
        @InjectRepository(User) private usersRepository:Repository<User>
    ){}

//método para almacenar un nuevo usuario
create(user:CreateUserDto){
    const newUser=this.usersRepository.create(user);
    return this.usersRepository.save(newUser);
}

findAll(){
    return this.usersRepository.find({relations:['roles']});
}

findAll_id(id:number){
    return this.usersRepository.findOneBy({id});
}

async update (id:number, user:UpdateUserDto){
    const userFound = await this.usersRepository.findOneBy({id});
    if(!userFound){
        return new HttpException('Usuario no encontrado',HttpStatus.NOT_FOUND);
    }

    const updateUser= Object.assign(userFound,user);
    return this.usersRepository.save(updateUser);

}

}