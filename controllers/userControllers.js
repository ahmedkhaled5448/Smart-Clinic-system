const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../modles/User")

const register = async ( req , res ) => {
    try{
        const{ id, name, email, password, role } = req.body;
        if (!id || !name || !email || !password)
            return res.status(400).json({msg:"Data missing"})




    
    }
    catch (error) {

    }
};

const login = async ( req , res ) => {
    try{

    } 
    catch (error) {

    }
}

 

module.exports = {
    register,
    login
}