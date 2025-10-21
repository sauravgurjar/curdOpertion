// src/application/useCases/CreateUser.ts
import { User } from "../../domain/entities/User";
import { IUserRepository } from "../repositories/IUserRepository";
import bcrypt from "bcryptjs";

export class CreateUser {
    constructor(private userRepository: IUserRepository) {}

    async execute(data: { name: string; email: string; password: string }) {
        const hashedPassword = await bcrypt.hash(data.password, 10);
        const user = new User(Date.now().toString(), data.name, data.email, hashedPassword);
        return this.userRepository.save(user);
    }
}
