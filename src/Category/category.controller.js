import {categoryService} from "./Category.service.js";
import {productService} from "../Products/Products.service.js";

export const categoryController = {
    async createCategory(req, res, next) {
            const category = await categoryService.createCategory(req.file,req.body);

            return res.status(201).json({
                message: "category created successfully", category,
            });
        }


}