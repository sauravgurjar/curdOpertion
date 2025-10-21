// src/infrastructure/controllers/AuthController.ts
import { Request, Response } from "express";
import { AuthenticateUser } from "../../application/useCases/AuthenticateUser";
import { UserRepository } from "../repositories/UserRepository";

const userRepo = new UserRepository();
const authenticateUser = new AuthenticateUser(userRepo);

export const loginController = async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body;
        const result = await authenticateUser.execute(email, password);
        res.json(result);
    } catch (err: any) {
        res.status(400).json({ message: err.message });
    }
};
