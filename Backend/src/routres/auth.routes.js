import { Router } from "express";
import * as authController from "../controllers/auth.controller.js";

const authRouter = Router();

authRouter.post("/register",authController.registerUserController);

authRouter.post("/login",authController.login);

authRouter.get("/getMe",authController.getMe);

authRouter.post("/refreshToken",authController.refreshToken);

authRouter.post("/logout",authController.logout);

export default authRouter;