import nodemailer from "nodemailer";
//sending email for the user
//calling
export const sendEmail = async ({to, subject, html,attachment})=>{
    // Create a transporter using SMTP
    //start connection
    const transporter = nodemailer.createTransport({
        host: "smtp.example.com",
        port: 465,
        secure: true,
        service: "gmail",
        // use STARTTLS (upgrade connection to TLS after connecting)
        auth: {
            //الاكونت الي حنبعت منه الباسورد للمستخدم
            user: process.env.NODE_MAILLER_AUTH_EMAIL,
            pass: process.env.NODE_MAILLER_PASSWORD,
        },
    });
    //start sending the email of the user
    const info = await transporter.sendMail({
        from: `"maryam" <${process.env.NODE_MAILLER_AUTH_EMAIL}>`, // sender address
        to:to || process.env.NODE_MAILLER_SENDER_EMAIL,
        //نشوف الي اتبعت او كان حيتبعت
        // list of recipients
        subject:subject|| "Hello", // subject line
        html: html || "<b>Hello world?</b>",
        attachments: attachment || [],
    });
    //the email is accepted or not
    return !!info.accepted.length;
}