const mongoose = require("mongoose");

const MenuSchema = new mongoose.Schema({
  name: { type: String, required: true, trim:true },
  description: { type: String,trim: true },
  price: { type: Number, required: true, min: 0 },
  category: { type: String, required: true,    enum: ["Shawarma","Burger","Pizza","Snacks","Drinks","Rice","Dessert" ] }, // e.g. "Shawarma", "Snacks", "Drinks"
  foodType: {type: String, enum: ["Veg", "Non-Veg", "Vegan"],default: "Non-Veg" },
  image: { type: String }, // URL from Cloudinary
  available: { type: Boolean, default: true },
  preaprationTime: {type: Number, default: 10},
  rating: {type: Number, default: 0},
}, { timestamps: true });

module.exports = mongoose.model("Menu", MenuSchema);
