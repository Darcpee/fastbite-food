

//  Add item to cart
const Cart = require("../model/cartmodel")
const Menu = require("../model/menumodel"); // assuming you have Menu model

exports.addToCart = async (req, res) => {
  try {
    const { userId, itemId, quantity } = req.body;

    const menuItem = await Menu.findById(itemId);
    if (!menuItem) return res.status(404).json({ message: "Menu item not found" });

    // find user's cart or create a new one
    let cart = await Cart.findOne({ userId });
    if (!cart) cart = new Cart({ userId, items: [], totalPrice: 0 });

    // check if item already in cart
    const existingItemIndex = cart.items.findIndex(
      (item) => item.itemId.toString() === itemId
    );

    if (existingItemIndex > -1) {
      // update quantity
      cart.items[existingItemIndex].quantity += quantity;
    } else {
      // push new item
      cart.items.push({
        itemId,
        items: menuItem.items,
        price: menuItem.price,
        quantity
      });
    }

    // recalc total price
    cart.totalPrice = cart.items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    await cart.save();
    res.status(200).json({ message: "Item added to cart successfully", cart });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};




// Remove item
exports.removeItem = async (req, res) => {
  try {
    const { menuItemId } = req.body;
    const userId = req.user.id;

    const cart = await Cart.findOne({ user: userId });
    if (!cart) return res.status(404).json({ message: "Cart not found" });

    cart.items = cart.items.filter(i => i.menuItem.toString() !== menuItemId);
    cart.totalPrice = cart.items.reduce((sum, i) => sum + i.quantity * i.price, 0);
    await cart.save();

    res.status(200).json({ message: "Item removed", cart });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

//  Update item quantity
exports.updateQuantity = async (req, res) => {
  try {
    const { menuItemId, quantity } = req.body;
    const userId = req.user.id;

    const cart = await Cart.findOne({ user: userId });
    if (!cart) return res.status(404).json({ message: "Cart not found" });

    const item = cart.items.find(i => i.menuItem.toString() === menuItemId);
    if (!item) return res.status(404).json({ message: "Item not found in cart" });

    item.quantity = quantity;
    cart.totalPrice = cart.items.reduce((sum, i) => sum + i.quantity * i.price, 0);
    await cart.save();

    res.status(200).json({ message: "Quantity updated", cart });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

//  Get user cart
exports.getCart = async (req, res) => {
  try {
    const userId = req.user.id;
    const cart = await Cart.findOne({ user: userId }).populate("items.menuItem");
    if (!cart) return res.status(404).json({ message: "Cart is empty" });
    res.status(200).json(cart);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
