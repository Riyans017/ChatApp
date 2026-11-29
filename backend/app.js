
import { app } from "./index.js";
import express from 'express'
import path from 'path'
import cookieParser from "cookie-parser";
import { clerkMiddleware } from '@clerk/express'
import cors from 'cors'



app.use(cookieParser())
configDotenv({
    path:'./.env'
})
app.use(cors({origin:process.env.FRONTED_URL,credentials:true}))
app.use(clerkMiddleware())
app.use(express.json({limit:"16kb"}))
app.use(express.urlencoded({extended:false,limit:"16kb"}))
app.use(express.static(path.join(__dirname,'public')))