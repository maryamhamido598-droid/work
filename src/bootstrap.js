import userRoutes from "./User/User.routes.js";
import categoryRoutes from "./Category/category.routes.js";
export const bootstrap = (app , express) => {
    app.use(express.json());
    app.use("/user", userRoutes);
    app.use("/category", categoryRoutes);
}