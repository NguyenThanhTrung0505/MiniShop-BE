import express from "express";
import productRoutes from "./routes/productRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import cartRoutes from "./routes/cartRoutes.js";
import { errorHandle } from "./middlewares/errorMiddleware.js";
import "dotenv/config";
import cors from "cors";
import path from "path";
const app = express();
const port = process.env.PORT || 3000;
app.use(express.json());
const globalLogger = (req, res, next) => {
    console.log(`${Date()} ${req.method} ${req.url}`);
    next();
};
app.use(cors());
app.use(globalLogger);
app.use("/products", productRoutes);
app.use("/", authRoutes);
app.use("/order", orderRoutes);
app.use("/home/cart", cartRoutes);
app.use(
    "/uploads",
    express.static(path.join(import.meta.dirname, "/public/uploads")),
);
app.use(errorHandle);
app.listen(port, () => {
    console.log("listen port 3000");
});
