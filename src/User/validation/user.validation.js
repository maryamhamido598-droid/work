import * as z from "zod";
//defining
const userSignup = z.object({
    fName: z.string(),
    lName: z.string(),
    email: z.email(),
    Password: z.string(),
    confirmPassword: z.string(),
    DOB: z.iso.time(),
    address: z.string()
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