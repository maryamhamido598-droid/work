import Router from "express";
import {userController} from "./User.controller.js";
import {userValidation} from "../Utilis/validation/validation.utilits.js";

export const userRoutes = Router();
userRoutes.post("/signup", userValidation, userController.signup);
userRoutes.post("/signin", userController.signin);
userRoutes.post("/forgotPassword", userController.forgotPassword);
export default userRoutes;
