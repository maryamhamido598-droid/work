import  Router  from "express";
import {categoryController } from "./Category.controller.js";
import multer from "multer";
export const categoryRoutes = Router();
categoryRoutes.post("/create",multer().single(photo),categoryController.createCategory);


export default categoryRoutes;