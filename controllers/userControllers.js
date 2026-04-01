const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../modles/User")

const {  registerSchema, loginSchema } = require("./validation/userValidation");

const register = async ( req , res ) => {
 try{
     const { error, value } = registerSchema.validate(req.body, {
      abortEarly: false,
      stripUnknown: true,
    });

     if (error) {
      return res.status(400).json({msg:"invalid data"});
    }

    const{name, email, password, role} = value;
  
    const userExisit = await User.findOne({ email });
    if (userExisit) return res.status(400).json({msg:"Account already exisit"})
            
    const hashpassword  = await bcrypt.hash(password,10)  

    const user = await User.create({
    name,
    email,
    password: hashpassword ,
    role,
    });   
console.log(user)
    res.status(201).json({
    msg:"Account created successfully",
    data:user})

    }catch(error){
    console.log(error);
    res.status(500).json({ msg: "Server error" });
    }
    };



const login = async ( req , res ) => {
    try{
        const {email , password} = req.body ;

    if(!email || !password)
    return res.status(400).json({msg:"missing data"});

    const user = await User.findOne({ email });
    if (!user)
    return res.status(404).json({ msg: "account not found please create account" });
        
    const matchPassword = await bcrypt.compare(password, user.password);
    if (!matchPassword)
    return res.status(400).json({ msg: "Invalid Password" });

    const token = jwt.sign(
    {
    id: user._id,
    role: user.role
    },
    process.env.JWT_SECRET,
    {
    expiresIn:"2d"
    }
    );

    res.status(200).json({msg: "Success Login",token});
    } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "Server error" });
    }
    };
 

    module.exports = {
    register,
    login
    }


