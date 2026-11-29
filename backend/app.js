import { app } from "./index.js";
import express from 'express'
import path from 'path'
import cookieParser from "cookie-parser";


app.use(cookieParser())
app.use(express.json({limit:"16kb"}))
app.use(express.urlencoded({extended:false,limit:"16kb"}))
app.use(express.static(path.join(__dirname,'public')))