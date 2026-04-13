import * as z from "zod";
//defining
const userSignup = z.object({
    fName: z.string(),
    lName: z.number(),
    email: z.number(),
    Password: z.number(),
    confirmPassword: z.number(),
    DOB: z.iso.time(),
    address: z.number()
});
export const userValidation = (req, res, next) => {
    const data = req.body;
    try {
        userSignup.parse(data)

    } catch (error) {
        next(error);
    }
    next();
}
