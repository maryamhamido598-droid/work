import {sendEmail} from "../../service/send/sendEmail.service.js";
import {EventEmitter} from "events";

export const eventEmitter = new EventEmitter();

eventEmitter.on('reset Password', async (data) => {
    const isSendEmail = await sendEmail({
        subject: "Password Reset Request",
        to: data.email,
        html: `
        <h1>Password Reset Request</h1>
        <p>You have requested to reset your password.</p>
        <p>Your OTP code is: <strong>${data.otp}</strong></p>
        <p>This code will expire in 15 minutes.</p>
        <p>If you did not request this, please ignore this email.</p>
    `
    });

    if (!isSendEmail) {
        throw new ResponseError(404, 'Failed to send password reset email');
    }

});