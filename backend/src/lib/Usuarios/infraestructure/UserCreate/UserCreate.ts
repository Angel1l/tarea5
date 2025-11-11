import { User } from "../../domain/User";
import { UserDireccion } from "../../domain/UserDireccion";
import { UserId } from "../../domain/UserId";
import { UserName } from "../../domain/UserName";
import { UserLastName } from "../../domain/UserLastName";
import { UserRepository } from "../../domain/UserRepository";

export class UserCreate {
    constructor (private repository: UserRepository ){

    }

    async run(
        id:string,
        name:string,
        direccion:string,
        lastaname:string,
    ):Promise<void>{
        const user = new User(
            new UserId(id),
            new UserName(name),
            new UserDireccion(direccion),
            new UserLastName(lastaname),
        );
        return this.repository.create(user)
    }

}