// src/infrastructure/controllers/UserController.ts
import { Request, Response } from "express";
import { CreateUser } from "../../application/useCases/CreateUser";
import { UserRepository } from "../repositories/UserRepository";

const userRepo = new UserRepository();
const createUser = new CreateUser(userRepo);

export const registerController = async (req: Request, res: Response) => {
    try {
        const result = await createUser.execute(req.body);
        res.status(201).json(result);
    } catch (err: any) {
        res.status(400).json({ message: err.message });
    }
};
