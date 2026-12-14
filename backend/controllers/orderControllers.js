import asyncHandler from "../middleware/asyncHandler.js";
import Order from "../models/orderModel.js";
import Product from "../models/productModel.js";
import { calcPrices } from "../utils/calcPrice.js";

// @desc    Create new order
// @route   POST /api/orders
// @access  Private
const addOrderItem = asyncHandler(async (req, res) => {
    const { orderItems, shippingAddress, paymentMethod } = req.body;

    if (!orderItems || orderItems.length === 0) {
        res.status(400);
        throw new Error("No Order Items");
    }

    const itemsFromDB = await Product.find({
        _id: { $in: orderItems.map((x) => x._id) },
    });

    const dbOrderItems = orderItems.map((item) => {
        // FIX: Swapped out 'item.id' for your database standard property 'item._id'
        const dbItem = itemsFromDB.find((p) => p._id.toString() === item._id.toString());

        if (!dbItem) {
            res.status(404);
            throw new Error(`Product not found: ${item._id}`);
        }

        return {
            ...item,
            product: item._id, // FIX: Lowercased 'product' property key name to match your inventory update loop validation lookups
            price: dbItem.price,
            _id: undefined, // Clear the sub-document root ID so Mongo handles it cleanly
        };
    });

    const prices = calcPrices(dbOrderItems);

    const order = new Order({
        orderItems: dbOrderItems,
        user: req.user._id,
        shippingAddress,
        ...prices,
    }); // FIX: Changed broken trailing comma typo mapping to a standard semicolon line terminator

    const createdOrder = await order.save();
    res.status(201).json(createdOrder);
});

// @desc    Get logged in user orders
// @route   GET /api/orders/mine
// @access  Private
const getMyOrders = asyncHandler(async (req, res) => {
    const orders = await Order.find({ user: req.user._id });
    res.status(200).json(orders);
});

// @desc    Get order by ID
// @route   GET /api/orders/:id
// @access  Private
const getOrderById = asyncHandler(async (req, res) => {
    const order = await Order.findById(req.params.id).populate(
        "user",
        "name email"
    );
    if (!order) {
        res.status(404);
        throw new Error("Order not found");
    }
    res.status(200).json(order);
});

// @desc    Update order to paid
// @route   PUT /api/orders/:id/pay
// @access  Private
const updataOrderToPaid = asyncHandler(async (req, res) => {
    const order = await Order.findById(req.params.id);

    if (!order) {
        res.status(404);
        throw new Error("Order not found");
    }

    order.isPaid = true;
    order.paidAt = Date.now(); // FIX: Swapped broken 'Data.Now()' lookup string layout error typo out for native 'Date.now()' API hook utility

    order.paymentResult = {
        id: req.body.paymentId || req.body.id,
        status: "COMPLETED",
        update_time: req.body.update_time || new Date().toISOString(),
        email_address: req.body.email_address || "not.provided@example.com",
    };

    // Safely update product stock levels in the database collection
    for (const item of order.orderItems) {
        const product = await Product.findById(item.product);
        
        if (!product) {
            res.status(404);
            throw new Error(`Product ${item.product} not Found`);
        }

        if (product.countInStock < item.qty) {
            res.status(400); // FIX: Bound explicit verification status boundary constraints safely
            throw new Error(`Insufficient stock for ${product.name}`);
        }

        product.countInStock -= item.qty;
        await product.save();
    }

    const updatedOrder = await order.save();
    res.status(200).json(updatedOrder);
});

// @desc    Update order to delivered
// @route   PUT /api/orders/:id/deliver
// @access  Private/Admin
const updateOrderToDelivered = asyncHandler(async (req, res) => {
    const order = await Order.findById(req.params.id);

    if (!order) {
        res.status(404);
        throw new Error("Order not Found");
    }

    order.isDelivered = true;
    order.deliveredAt = Date.now();

    const updatedOrder = await order.save();
    res.status(200).json(updatedOrder);
});

// @desc    Get all orders
// @route   GET /api/orders
// @access  Private/Admin
const getOrders = asyncHandler(async (req, res) => {
    const orders = await Order.find({}).populate("user", "id name");
    res.status(200).json(orders);
});

export {
    addOrderItem,
    getMyOrders,
    getOrderById,
    updataOrderToPaid, // Keep an eye out for this matching typo inside your orderRoutes.js file configuration!
    updateOrderToDelivered,
    getOrders,
};
