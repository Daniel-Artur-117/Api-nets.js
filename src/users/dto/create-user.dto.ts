export class CreateUserDto{
//Esta es la informacion que se enviara a la peticion
    name:string;
    lastname:string;
    email:string;
    phone:string;
    password:string;
    image?:string;
    notification_token?:string;

}