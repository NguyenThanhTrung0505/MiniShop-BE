import express from "express";
import { upload } from "../middlewares/uploadMiddleware.js";
import {
    createProduct,
    deleteProduct,
    getAllProducts,
    getProductById,
    changeProductById,
    getNameProducts,
} from "../controllers/productController.js";
import { checkAdmin, verifyToken } from "../middlewares/authMiddleware.js";
import { validate } from "../middlewares/validateMiddleware.js";
import { productSchema } from "../schemas/productSchema.js";
import { resizeAndConvertToWebp } from "../middlewares/coverFileMiddleware.js";
const router = express.Router();
router.get("/name", getNameProducts);
router.get("/:id", getProductById);
router.get("/", getAllProducts);
router.post(
    "/",
    verifyToken,
    checkAdmin,
    upload.single("image"),
    resizeAndConvertToWebp,
    validate(productSchema),
    createProduct,
);
router.put(
    "/:id",
    verifyToken,
    checkAdmin,
    upload.single("image"),
    resizeAndConvertToWebp,
    changeProductById,
);
router.delete("/:id", verifyToken, checkAdmin, deleteProduct);
export default router;
