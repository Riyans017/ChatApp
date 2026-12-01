import mongoose from "mongoose";
import { dbName } from "../const.js";

async function dbConnection(){
    try{
        const instance = await mongoose.connect(`${process.env.MONGODB_URI}/${dbName}`);
        console.log(`Database host is :  ${instance.connection.host}`)
    }
    catch(err){
        console.log('Error in database due to ',err)
        process.exit(1)
    }
}

export default dbConnection