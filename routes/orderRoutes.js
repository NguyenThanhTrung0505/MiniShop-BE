import express from "express";
import { checkAdmin, verifyToken } from "../middlewares/authMiddleware.js";
import {
    createOrderController,
    getProductsByIdController,
} from "../controllers/orderController.js";

const router = express.Router();
router.post("/", createOrderController);
router.get("/products-by-id", getProductsByIdController);
export default router;
