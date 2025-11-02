import {IsEmail,IsNotEmpty, IsString, MinLength} from 'class-validator';

export class RegisterAuthDto {
    @IsNotEmpty({message:'El nombre no debe ir vacío'})
    @IsString({message:'El nombr debe ser una cadena de texto'})
    name: string;

    @IsNotEmpty({message:'El apellido no debe ir vacío'})
    @IsString({message:'el apellido debe ser una cadena de texto'})
    lastname: string;

    @IsNotEmpty({message:'el email no debe ir vacío'})
    @IsString({message:'El email debe ser una cadena de texto'})
    @IsEmail({},{message:'El email, no es valido'}) 
    email: string;

    @IsNotEmpty({message:'El telefono no debe ir vacío'})
    @IsString({message:'El teléfono debe ser una cadena de texto'})
    phone: string;

    @IsNotEmpty({message:'la contraseña no debe ir vacía'})
    @IsString({message:'el password debe ser una cadena de texto'})
    @MinLength(6,{message:'Mínimo 6 caracteres'})
    password: string;

    rolesIds:string[];
    
}