import express from 'express'
import dbConnection from './db/dbConnection.js'

const app = express()

dbConnection().then(()=>{
    console.log('Successfully connected to the database')
    app.listen(process.env.PORT,()=>{
         console.log('Server is running at port',process.env.PORT)
    })
}).catch((err)=>{
    console.log('Error occured while connecting to the database')
})



export {app}