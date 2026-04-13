//توفير ارقام عشوئيه للتشفير الامن ولا يمكن التنبؤ بها
import crypto from "node:crypto";
/**
 * Generate a random OTP (One Time Password)
 */
// عرفنا الداله واستقبلنا مدخل واحد طوله محددو بنرجع نص  string
export const generateOTP = (length = 4) => {
    //1 digits بنسحب منها ارقام الكود
    const digits = "0123456789";
    //2 otp متعير فاضي حجمع الارقام فيه
    let otp = "";
    //بيعمل  Bytes عشوائي بعدد طول ال otp كل بايت فيه رقم عشوائي
    const randomValues = crypto.randomBytes(length);
    for (let i = 0; i < length; i++) {
        // نأخذ قيمة البايت العشوائي (0-255) ونحصل على باقي القسمة على 10
        // لنحصل على مؤشر (Index) بين 0 و 9
        // ثم نستخدمه لاختيار رقم من سلسلة 'digits'
        otp += digits[randomValues[i] % 10];
    }
    // بترجع الرمز المتكون من ارقام
    return otp;
};