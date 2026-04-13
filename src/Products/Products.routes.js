import  Router  from "express";
import { productController } from "./Products.controller.js";

const productRoutes = Router();

productRoutes.get("/", productController.getAllProducts);
productRoutes.post("/", productController.addProduct);

export default productRoutes;
