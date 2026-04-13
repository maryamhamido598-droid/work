import prisma from "../../../prisma/prisma.client.js";

export const productService = {
    async getAllProducts() {
        return prisma.products.findMany({
            include: { category: true }, // optional: fetch category info
        });
    },

    async addProduct(payload) {
        const productExist = await prisma.products.findUnique({
            where: { name: payload.name },
        });

        if (productExist) {
            throw new Error("Product already exists");
        }

        return prisma.products.create({
            data: {
                name: payload.name,
                description: payload.description,
                price: payload.price,
                stockQuantity: payload.stockQuantity,
                categoryId: payload.categoryId,
                imageUrl: payload.imageUrl,
            },
        });
    },
};
