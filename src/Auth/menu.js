
const Menu = require("../model/menumodel");



//ADD MENU ITEMS
exports.addmenuitem = async(req,res)=>{
    const { name, price, category, description, available, preparationTime, rating }= req.body;
    try {
      const imageUrl = req.file ? req.file.path : null;

       console.log("Uploaded file info:", req.file);
    console.log("Cloudinary image URL:", imageUrl);
       const newMenuitem = new Menu({
        name,
        price,
        category,
        description,
        available,
        preparationTime,
        rating,
        image:imageUrl
       })
       const savednewMenuitem = await newMenuitem.save();
       res.status(201).json({
        message:"menu item added",
        data:savednewMenuitem
       }) 
    } catch (error) {
       console.log(error);
       res.status(500).json({
        status:"error occured while adding menu item",
        message:"error"
       }) 
    }
};

//get MENU ITEMS ID
exports.getMenuItemsByID = async (req,res) =>{
    const { id } = req.params;
    try {
        const newMenuitem = await Menu.findById(id);
        if (!newMenuitem) {
           res.status(404).json({ message:"no menu list"})  
        }
        res.status(201).json({
        status:"Menu List",
        message:"successful Menu List"
    })
    } catch (error) {
      console.log(error);
   res.status(501).json({
    status:"No Menu List",
    message:"no list found"
   })  
    }
}

//GET ALL MENU ITEMS
exports.getAllMenuItems =async(req,res) =>{

    try {
         const newMenuitem = await Menu.find();
    
    if (!newMenuitem) {
        res.status(404).json({ message:"no menu list"})
    }
    res.status(201).json({
        status:"Menu List",
        message:"successful Menu List"
    })
} catch (error) {
   console.log("Error fetching menu item by ID:",error);
   res.status(501).json({
    status:"No Menu List",
    message:"no list found"
   })
}
}

//UPDATES  MENU ITEMS
exports.updateMenuItem = async (req, res) => {
  try {
    const updatedMenu = await Menu.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!updatedMenu) return res.status(404).json({ message: "Menu item not found" });
    res.status(200).json({
      message: "Menu item updated successfully",
      menu: updatedMenu
    });
  } catch (error) {
    console.error("Error updating menu:", error);
    res.status(500).json({ message: "Error updating menu item" });
  }
};

// DELETE MENU ITEMS
exports.deleteMenuItems = async()=>{
    const { id } = req.params;

    try {
        const newMenuitem = await Menu.findByIdAndDelete(req.params.id);
        
        if (!newMenuitem) {
            res.status(404).json({message:"Menu item not found"})
        }
         res.status(200).json({
      message: "Menu item deleted successfully",
      menu: updatedMenu
    });
    
    } catch (error) {
      console.error("Error updating menu:", error);
    res.status(500).json({ message: "Error delete menu item" });  
    }
}