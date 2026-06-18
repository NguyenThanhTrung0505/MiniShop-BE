import { catchAsync } from "../utils/catchAsync.js";
import {
    createOrderService,
    getProductsByIdService,
} from "../services/orderService.js";

export const createOrderController = catchAsync(async (req, res) => {
    const userId = req.body.userId;
    const totalPrice = req.body.totalPriceOrder;
    const cartItems = req.body.products;
    const orderInfo = req.body.data;
    if (!userId) {
        return res.status(404).json({ error: "ID là bắt buộc!" });
    }
    if (!totalPrice) {
        return res.status(404).json({ error: "Price là bắt buộc!" });
    }
    if (!cartItems) {
        return res.status(404).json({ error: "Sản phẩm là bắt buộc!" });
    }
    const intUserId = parseInt(userId);
    const createOrder = await createOrderService(
        intUserId,
        cartItems,
        totalPrice,
        orderInfo,
    );
    res.status(201).json({
        message: "Đã cập nhật sản phẩm",
        OrderId: createOrder,
    });
});

export const getProductsByIdController = catchAsync(async (req, res) => {
    const userId = req.query.userId;
    const productId = req.query.productId;
    const intUserId = parseInt(userId);
    const intProductId = parseInt(productId);
    const result = await getProductsByIdService(intUserId, intProductId);
    res.json({ data: result });
});
