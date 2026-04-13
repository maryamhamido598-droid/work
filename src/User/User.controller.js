import {userService} from "./User.service.js";
import prisma from "../../prisma/prisma.client.js";
import {generateOTP} from "../Utilis/OTP/otp.utilits.js";
import {sendEmail} from "../service/send/sendEmail.service.js";
import {eventEmitter} from "../Utilis/EmailEvent/emailEvent.utilits.js";
import {generateHash} from "../Utilis/Hashing/generateHash.utilits.js";

export const userController = {
    //func.(controller middle ware )
    async signup(req, res, next) {
        //استقبال الداتا
        const data = req.body;
        //نوديها للسيرفير
        const user = await userService.signup(data);
        return res.status(200).json({
            status: "user created successfully",

        })
    },


    async signin(req, res, next) {
        const data = req.body;
        const payload = await userService.signin(data);
        return res.status(200).json({
            status: "user login successfully",
            user: payload.user,
            accessToken: payload.accessToken,
            refreshToken: payload.refreshToken,
        })
    },

    async forgotPassword(req, res, next) {
        //نطلب الايميل
        //نربط بالسيرفير ونبعت الايميل
        const user = await userService.forgotPassword(req.body.email);
        //create OTP
        const otp = generateOTP(4);
        //لازم نعمل hashing عشان مش اي حد يشوف ال otp
        const hashedOtp =await generateHash(otp,10);
        await userService.storeOtp({email:req.body.email,otp: hashedOtp});
        //send Email
        // const sendOtpEmail = await sendEmail({
        //     to: user.email,
        //     subject: "otp for forgot password",
        //     html: `<p>${otp}</p>`,
        // });
        //or to be faster
        //ممكن اوصله قبل ما الحاجه توصله
        eventEmitter.emit("reset password",
            {email: user.email, otp})
        //send res
        return res.status(200).json({
            massage: "Otp for forget password sending successfully",
        })
    }
}

