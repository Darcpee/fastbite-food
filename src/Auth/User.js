const express = require("express");
const mongoose = require("mongoose");
const User = require("../model/usermodel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const saltRounds = 10;
const dotenv = require("dotenv");
const multer = require("multer");
dotenv.config();



//check if user already exists
exports.checkUserExists = async (email, phone) => {
    const UserByEmail = await User.find({ email:email});
    const UserByPhone = await User.find({ phone:phone});
    if (UserByEmail.length > 0 || UserByPhone.length > 0) {
        return true;
    }else{
        return false;

    }
    }

//USER SIGNUP

exports.SignUp = async(req,res) =>{
     console.log("REQ.BODY:", req.body)
    const { Username, Email, Phone, role, Password }= req.body;
     if (!Username || !Email || !Password) {
      return res.status(400).json({ message: "Name, Email and password are required" });
    }
    const userExist = await this.checkUserExists(Email, Phone);
    if (userExist)
        return res.status(409).json({ message: "user with the gmail, phone already exist"});
    


    const hashedPassword = await bcrypt.hash(Password, 10);
    try {
     const newUser =new User({
        Username,
        Email,
        role: role.toLowerCase(),
        Password:hashedPassword,
        Phone,
        
        })
        const savednewUser =await newUser.save();

         const userToReturn = {
      _id: savednewUser._id,
      Username: savednewUser.Username,
      Email: savednewUser.Email,
      Phone: savednewUser.Phone,
      role: savednewUser.role
    };
        res.status(201).json({
            message:"user registerd",
            data:userToReturn
             
        })
    } catch (error) {
        console.log(error)
       res.status(500).json({
        status:"error occured while registering",
        message:"error"
       }) 
    }
};

//USER LOGIN
exports.Login = async(req,res) =>{
      console.log("REQ.BODY:", req.body)
    const { Email, Password } = req.body;
    try {
        const user = await User.findOne({ Email:Email});
        if (!user) {
           return res.status(404).json({
            status:"user not found",
            message:"login failed"
           }) 
        }
        console.log("Typed password:", Password);
        console.log("Stored password:", user.Password);

        const isPasswordvalid = await bcrypt.compare(Password, user.Password);
        if (!isPasswordvalid) {
            return res.status(401).json({
                status:"invalid password",
                message:"login failed"
            })
        }
     console.log( "JWT_SECRET", process.env.JWT_SECRET);
     console.log("REFRESH_SECRET:", process.env.REFRESH_SECRET);
        const token = jwt.sign({ id:user._id}, process.env.JWT_SECRET, {expiresIn:"7h"});
        const refreshToken = jwt.sign(
      { id: user._id },
      process.env.REFRESH_SECRET,
      { expiresIn: "7d" }
    )
    user.refreshToken = refreshToken;
    await user.save();

    res.cookie("jwt", refreshToken, { httpOnly: true });
            return res.status(200).json({
                status:"login successful",
                message:"login successful",
                token:token,
                user:{
                    id:user._id,
                    Email:user.Email,
                    role: user.role
                }
            });
        
    } catch (error) {
        console.log(error);
      return res.status(500).json({
        status:"error occured while logging in",
        message:"error"
      });  
    }
};
//LOGOUT
exports.logoutUser = async (req, res) => {
  res.clearCookie("jwt");
  res.json({ message: "Logged out" });
};

// update user
exports.UpdateUser = async(req,res) =>{
    const { id } = req.params;
    try {
        const newUser= await User.findByIdAndUpdate(id,req.body,{
        new:true,
        runValidators:true,
        });
        if (!newUser) {
            res.status(404).json({ message:"couldn't update"})
        }
        res.status(200).json({
            status:"update successful",
             message:"successfully updated"
        })
    } catch (error) {
       console.log(error);
       res.status(200).json({
            status:"error",
             message:"update failed"
        }) 
    }
}

