import express from 'express'
import dbConnection from './db/dbConnection.js'
import dns from 'dns'
import { configDotenv } from 'dotenv'

const app = express()
dns.setServers(['8.8.8.8','1.1.1.1'])

configDotenv()
dbConnection().then(()=>{
    console.log('Successfully connected to the database')
    app.listen(process.env.PORT,()=>{
         console.log('Server is running at port',process.env.PORT)
    })
}).catch((err)=>{
    console.log('Error occured while connecting to the database')
})

if(process.env.NODE_ENV === 'production') job.start()



export {app}