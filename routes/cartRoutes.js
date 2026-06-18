import express from "express";
import {
    addToCartController,
    getAllProductInCartController,
    getNumberProductController,
    updateCartItemQuantityController,
} from "../controllers/cartController.js";
import { verifyToken } from "../middlewares/authMiddleware.js";
const router = express.Router();
router.post("/", verifyToken, addToCartController);
router.get("/total-products", verifyToken, getNumberProductController);
router.get("/products", verifyToken, getAllProductInCartController);
router.patch(
    "/update-product-quantity/:id",
    verifyToken,
    updateCartItemQuantityController,
);
export default router;
