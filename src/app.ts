import express, { Application } from "express";
import cors from "cors";
import dotenv from "dotenv";
import router from "./routes/index";
import { registerController } from "./infrastructure/controllers/UserController";
import { loginController } from "./infrastructure/controllers/AuthController";

dotenv.config();

const app: Application = express();

app.use(cors());
app.use(express.json());
app.use("/v1", router);


export default app;
