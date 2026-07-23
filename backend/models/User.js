import mongoose from "mongoose";
const userSchema = new mongoose.Schema(
    {
     fullName :{
        type : String,
        required :[true,"Fullname is required"],
        trim : true,
     },
     email :{
        type : String,
        required : [true,"Email is required"],
        unique : true,
        trim : true,
        lowercase : true

     },
     password :{
         type: String,
      required: [true, "Password is required"],
      minlength: 6,
     },
    },
    {
        timestamp : true
    }
)
const User = mongoose.model("User",userSchema)
export default User