import mongoose from 'mongoose'


const userSchema = new mongoose.Schema({
    clerkId:{
      type:String,
      required:true,
      unique:true
    },
    fullName:{
    type:String,
    required:true,
    lowerCase:true,
 },
 email:{
    type:String,
    required:true,
    unique:true,
 },
 password:{
    type:String,
    required:true,
 },
 profilePic:{
    type:String,
    default:''
 }
},{
    timestamps:true,
})


export const User = mongoose.model('user',userSchema)