
// export const categoryService = {
//
//     async createcategory(payload) {
//         const categoryExist = await prisma.category.findUnique({
//             where: {categoryName: payload.categoryName},
//         });
//
//         if (categoryExist) {
//             throw new Error("category already exists");
//         }
//
//         return prisma.category.create({
//             data: {
//                 categoryName: payload.categoryName,
//                 discription: payload.discription,
//                 imageUrl: payload.imageUrl
//             },
//         });
//     },
// };


import prisma from "../../prisma/prisma.client.js";
import {v2 as cloudinary} from "../cloudinary";
import {nanoid} from "nanoid";

export const categoryService = {

    async categoryService(file, body) {
        console.log(file.path)
        let costumId= nanoid(4);
        console.log(costumId);
        const {public_id, secure_url} = await cloudinary.uplouder.uploud(file.path, {
            folder: `Ecommerce/categories/${costumId}`
        });

        return prisma.category.create({
            data: {

                categoryName: body.categoryName,
                discription: body.discription,
                imageUrl: secure_url,
                imagePublicId: public_id,

            }
        });
    }
}
