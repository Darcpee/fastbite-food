const Order = require("../model/ordermodel");
const Cart = require("../model/cartmodel");

exports.createOrder = async (req, res) => {
  try {
    const { userId, deliveryAddress } = req.body;

    // Find user's cart
    const cart = await Cart.findOne({ userId }).populate("items.itemId");
    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: "Your cart is empty" });
    }

    // Prepare order items
    const orderItems = cart.items.map(item => ({
      menuItem: item.itemId,
      quantity: item.quantity,
      price: item.price
    }));

    // Calculate total
    const totalAmount = cart.items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    // Create order
    const order = new Order({
      user: userId,
      items: orderItems,
      totalAmount,
      deliveryAddress,
      paymentStatus: "Pending",
      status: "Pending"
    });

    const savedOrder = await order.save();

    // Clear the cart
    await Cart.findOneAndDelete({ userId });

    // Optional: emit event if using socket.io
    // req.io?.emit("orderPlaced", savedOrder);

    res.status(201).json({
      message: "Order created successfully",
      order: savedOrder
    });
  } catch (error) {
    console.error("Create Order Error:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
// Get all orders for a user
exports.getUserOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id })
      .populate("items.menuItem")
      .sort({ createdAt: -1 });
    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Get single order
exports.getSingleOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate("items.menuItem");
    if (!order) return res.status(404).json({ message: "Order not found" });
    res.status(200).json(order);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// ✅ Update order status (Admin only)
exports.updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const order = await Order.findById(id);
    if (!order) return res.status(404).json({ message: "Order not found" });

    order.status = status;
    await order.save();

    // 🔔 Emit event for status update
    req.io.emit("orderUpdated", order);

    res.status(200).json({ message: "Order status updated", order });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
