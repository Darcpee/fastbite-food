const mongoose = require("mongoose")
const UserSchema = new mongoose.Schema({
    Username:{ type:String, required:true, trim: true },
    Password:{ type:String, required:true, },
    role:{ type:String, enum:[ "admin", "staffs", "customer"], default: "customer"},
    Phone:{ type:String, required:true, unique:true },
    Email:{ type:String, required:true, unique:true },
    createdAt: { type: Date, default: Date.now },
    refreshToken: { type: String }

});


module.exports = mongoose.model("User",UserSchema);
