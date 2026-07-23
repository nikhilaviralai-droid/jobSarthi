import bcrypt from "bcrypt";
import User from "../models/User.js";
import jwt from "jsonwebtoken";
import Job from "../models/Job.js";
export const registerUser = async (req, res) => {
    try{
      const {fullName,email,password} = req.body;
      if(!fullName || !email || !password){
        return res.status(400).json({
            success : false,
            message : "All Fields are required"
            
        });
      }

      const existingUser = await User.findOne({email});

      if(existingUser){
        return res.status(409).json({
            success : false,
            message : "User already exist"
        });
      }
      const hashedPassword = await bcrypt.hash(password,10);
      await User.create({
        fullName,
        email,
        password : hashedPassword
      });
      return res.status(201).json({
        success : true,
        message : "User registered succesfully",
      })
    }
    catch(error){
       console.log(error);

       return res.status(500).json({
         success : false,
         message : "Internal Server Error",
       });
    }
};
export const loginUser = async (req, res) => {
  try{
    const{email,password}= req.body;
    if(!email  || !password){
      return res.status(400).json({
        success : false,
        message :"Email and password are required"
      })
    }
    const user = await User.findOne({email});
    if(!user){
      return res.status(404).json({
        success : false,
        message : "user not found"
      })
    }
    const isPasswordMatch = await bcrypt.compare(
      password,
      user.password
    );
    if(!isPasswordMatch){
      return res.status(401).json({
        success : false,
        message : "Invalid Credentials"
      });
    }
    const token = jwt.sign(
      {
        userId : user._id,
      },
      process.env.JWT_SECRET,
      {
        expiresIn :"7d",
      }
    );
    return res.status(200).json({
  success: true,
  message: "Login successful",
  token,
});
  }
  catch(error){
    console.log(error);

       return res.status(500).json({
         success : false,
         message : "Internal Server Error",
       });
  }
};
