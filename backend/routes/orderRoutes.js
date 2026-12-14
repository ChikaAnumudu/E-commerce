import express from "express";

// FIX: Added the mandatory local '.js' file extension to the controller import string pointer
import {
    addOrderItem,
    getMyOrders,
    getOrderById,
    updataOrderToPaid, // Keep an eye on the spelling here vs your controller file definition!
    updateOrderToDelivered,
    getOrders,
} from "../controllers/orderControllers.js";

// FIX: Added the mandatory local '.js' file extension to the auth middleware import
import { admin, protect } from "../middleware/authMiddleware.js";

// FIX: Backed out one level up using '../' instead of './' to properly reference your backend root folder 
import  errorHandler  from '../middleware/errorHandler.js';

const router = express.Router();

router.route("/").post(protect, addOrderItem).get(protect, admin, getOrders);
router.route("/mine").get(protect, getMyOrders);
router.route("/:id").get(protect, getOrderById);
router.route("/:id/pay").put(protect, updataOrderToPaid);
router.route("/:id/deliver").put(protect, admin, updateOrderToDelivered);

export default router;
