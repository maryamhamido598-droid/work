import express from 'express';
import {bootstrap} from './src/bootstrap.js';
import dotenv from "dotenv";
dotenv.config();
const app=express();
bootstrap(app,express);
app.listen(3000,()=>{
    console.log('server started on port 3000')
})