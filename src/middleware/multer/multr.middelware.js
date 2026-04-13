import multer from "multer";
import dotenv from "dotenv";
import {v2 as cloudinary} from "cloudinary";
dotenv.config();
cloudinary.configure({
    cloud_name:process.env.CLOUD_NAME,
    api_key: process.env.API_KEY,
    api_secret: process.env.API_SECRET,

});
export const multerHost =()=>{
    const storage = multer.diskStorage({})
    const fileFilter = function (req,file,cd ){
        if (file.mimetype){
            return cd(null,true)
        }
        cd(new Error("No file uploaded"),500)
    }
    return multer.diskStorage({storage,fileFilter})
}