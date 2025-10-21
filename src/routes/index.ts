import { Router, Request, Response } from "express";
import { registerController } from "../infrastructure/controllers/UserController";
import { loginController } from "../infrastructure/controllers/AuthController";

const router = Router();

router.get("/", (req: Request, res: Response) => {
  res.json({ message: "API is running 🚀 (TypeScript + ESM)" });
});
router.post("/register", registerController);
router.post("/login", loginController);

export default router;
