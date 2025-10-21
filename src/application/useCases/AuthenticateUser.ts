// src/application/useCases/AuthenticateUser.ts
import { IUserRepository } from "../repositories/IUserRepository";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { config } from "../../config/env";

export class AuthenticateUser {
    constructor(private userRepository: IUserRepository) {}

    async execute(email: string, password: string) {
        const user = await this.userRepository.findByEmail(email);
        if (!user) throw new Error("User not found");

        const valid = await bcrypt.compare(password, user.password);
        if (!valid) throw new Error("Invalid credentials");

        const token = jwt.sign({ id: user.id }, config.JWT_SECRET, { expiresIn: "1h" });
        return { token, user };
    }
}
