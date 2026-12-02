
import { app } from "./index.js";
import express from 'express'
import path from 'path'
import cookieParser from "cookie-parser";
import { clerkMiddleware } from '@clerk/express'
import cors from 'cors'
import fs from 'fs'
import clerkWebhook from './webhooks/clerk.webhook.js'
import job from './libs/cron.js'


app.get('/api/webhook/clerk',express.raw({type:'application/json'}),clerkWebhook)

app.use(cookieParser())
configDotenv({
    path:'./.env'
})
app.use(cors({origin:process.env.FRONTED_URL,credentials:true}))
app.use(clerkMiddleware())
app.use(express.json({limit:"16kb"}))
app.use(express.urlencoded({extended:false,limit:"16kb"}))



const publicDir = path.join(process.cwd(),'public')



if(fs.existsSync(publicDir)){
    app.use(express.static(publicDir))
    app.get('/{*any}',(req,res,next)=>{
        res.sendFile(path.join(publicDir,'index.html'),(err)=>err &&next(err))
    })
}

if(process.env.NODE_ENV === 'production') job.start()