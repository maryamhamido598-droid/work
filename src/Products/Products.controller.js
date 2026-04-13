import { productService } from "./Products.service.js";

export const productController = {
    async getAllProducts(req, res, next) {
        try {
            const products = await productService.getAllProducts();
            return res.status(200).json({
                message: "success",
                data: products,
            });
        } catch (error) {
            next(error);
        }
    },

    async addProduct(req, res, next) {
        try {
            const payload = {
                name: req.body.name,
                description: req.body.description,
                price: req.body.price,
                stockQuantity: req.body.stockQuantity,
                categoryId: req.body.categoryId,
                imageUrl: req.body.imageUrl,
            };

            const product = await productService.addProduct(payload);

            return res.status(201).json({
                message: "product added successfully",
                data: product,
            });
        } catch (error) {
            next(error);
        }
    },
};
