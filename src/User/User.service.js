import prisma from "../../prisma/prisma.client.js";
import jwt from "jsonwebtoken"
import bcrypt from "bcrypt";

export const userService = {
    async signup(data) {
        if (data.password !== data.confirmPassword) {
            throw new Error("Passwords don't match");
        }
        const user = await prisma.user.findUnique({
            //هل الايميل موجود؟
            where: {
                email: data.email
            }
        });
        if (user) {
            throw new Error("User already exists");
        }
// secure password
        //using bcrypt to hash the password
        // we do it by
        // bcrypt.hash(myPlaintextPassword,saltRounds).then(function(hash){})
        const hashedPassword = await bcrypt.hash(data.password, 10);
        return prisma.user.create({
            // ابعت الداتا
            data: {
                fName: data.fName,
                lName: data.lName,
                email: data.email, // Store hash in your password DB.
                Password: hashedPassword,
                address: data.address,
                DOB: data.DOB,
                OTP:null
            }
        });
    },


    async signin(data) {
        if (data.password !== data.confirmPassword) {
            throw new Error("Passwords don't match");
        }
        const user = await prisma.user.findUnique({
            where: {
                email: data.email,
            }
        });
        if (!user) {
            throw new Error("User Not  exists");
        }
        const comparePasssword = await bcrypt.compare(data.password, user.Password);

        if (!comparePasssword) {
            throw new Error("entered password is incorrect");
        }
        console.log("Access Secret:", process.env.JWT_SECRET_USER_ACCESS);
        const accessToken = jwt.sign({
            fullName: `${user.fName} ${user.lName}`, email: user.email,
        }, process.env.JWT_SECRET_USER_ACCESS, {expiresIn: "5d"});
        const refreshToken = jwt.sign({
            //حجدد الدخول ب ال id بس
            userId: user.userId,
        }, process.env.JWT_SECRET_USER_REFRESH, {expiresIn: "10d"});
        return {accessToken, refreshToken, user};
    },

    async forgotPassword(email) {
        const isExisit = await prisma.user.findUnique({
            where: {
                email: email
            }
        })
        if (!isExisit) {
            throw new Error("Email already exists");
        }
        return isExisit;
    },
//نخزن otp
    async storeOtp(data) {
await prisma.user.update({
    where: {
        email: data.email
    },
    data:{
        OTP: data.OTP
    }
})
    }
}
