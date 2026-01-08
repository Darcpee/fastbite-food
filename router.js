const express = require ("express");
 const { SignUp, Login, UpdateUser, logoutUser } = require("./src/Auth/User");
const { addmenuitem, getMenuItemsByID, getAllMenuItems, updateMenuItem, deleteMenuItems } = require("./src/Auth/menu");
const router =express.Router();
const { upload } = require("./src/cloudinary");
const { addToCart } = require("./src/Auth/cart");
const { createOrder } = require("./src/Auth/order");
// const { Signup } = require("./src/Auth/User");
const image = "image";


router.post("/signup",SignUp);
router.post("/login",Login);
router.post("/logoutUser", (req, res) => {
    res.clearCookie("jwt");
    res.json({ message: "logged out" });
}, logoutUser);
router.put("/UpdateUser",UpdateUser);
router.post("/addmenuitem", upload.single("image"),addmenuitem);
router.get("/getMenuItemsByID/:id",getMenuItemsByID);
router.get("/getAllMenuItems",getAllMenuItems);
router.put("/updateMenuItem",updateMenuItem);
router.delete("/deleteMenuItems",deleteMenuItems);
router.post("/uploadImage", upload.single(image), (req,res) =>{
    try {
        if (!req,file) {
            return res.status(400).json({ message: "no file uploaded" });
        }
        res.status(200).json({
            message:"file uploaded successfully",
            data:req.file.path
        })
    } catch (error) {
     console.log(error);
     res.status(500).json({
        message:"error uploading file",
        error:error.message
     })   
    }
});
router.post ("/addToCart", addToCart);
router.post("/createOrder", createOrder);
   




module.exports = router;