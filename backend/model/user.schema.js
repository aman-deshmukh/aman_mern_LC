import mongoose from "mongoose";

const userSchema =new mongoose.Schema({
     username:{
        type:String,
        required:[true,"Username is required"],
        trim:true,
        unique:true,
        minLength:[3,"Username must be at least 3 character long"],
     },
     email:{
        type:String,
        required:[true,"Email is required"],
        unique:true,
        trim:true,
        lowercase:true,
        match:[/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,"Please fill a valid email address"]

     },
     password:{
        type:String,
        required:[true,"Password is required"],
        minLength:[6,"Password must be atleast 6 character long"]
     }
    },    
     {
          timestamps:true
     
     })

const User=mongoose.model("user",userSchema)
export default User