const jwt = require("jsonwebtoken");
const JWT_SECRET = process.env.JWT_SECRET;


//AUTH MIDDLEWARE
exports.authMiddleware = (req,res,next) =>{
    const token = req.headers.authorization?.split("")[1];
    console.log("token", token);
    console.log("JWT_SECRET in authmiddleware", JWT_SECRET);
    console.log("header recieved", req.headers.authorization);
    if (!token) {
        return res.status(401).json({
          status: "unauthorized",
          message: "no token provided"
        })
    }
    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        console.log("decoded token", decoded);
        req.user = decoded;
        next();
        res.status(200).json({
            message:"token is valid"
        })
    } catch (error) {
        console.log(error);
       res.staus(401).json({
        status:"invalid token"
       }) 
    }
}

//ADMIN AUTH MIDDLEWARE
exports.adminAuthmiddleware = (req,res,next) =>{
    if (req.user.role !=="admin") {
       return res.status(403).json({
        status:"forbidden",
        message:"admin access required"
       }) 
    }
    next();
};

   