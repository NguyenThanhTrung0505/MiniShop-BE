import {
    addToCartService,
    getAllProductInCartService,
    getNumberProductService,
    updateCartItemQuantityService,
} from "../services/cartService.js";
import { catchAsync } from "../utils/catchAsync.js";
export const addToCartController = catchAsync(async (req, res) => {
    const { userId, id, quantity } = req.body;
    if (!userId || !id || !quantity) {
        return res.status(404).json({ error: "Không tìm thấy sản phẩm!" });
    }
    const intUserId = parseInt(userId);
    const intProductId = parseInt(id);
    const addProductToCard = await addToCartService(
        intUserId,
        intProductId,
        quantity,
    );
    res.json({ message: "Thành công", data: addProductToCard });
});

export const getNumberProductController = catchAsync(async (req, res) => {
    const user_id = req.query.userId;
    if (!user_id) {
        return res.status(404).json({ error: "Không tìm thấy ID!" });
    }
    const intUserId = parseInt(user_id);
    const totalProduct = await getNumberProductService(intUserId);
    res.json({ message: "Thành công", data: totalProduct });
});

export const getAllProductInCartController = catchAsync(async (req, res) => {
    const user_id = req.query.userId;
    const intUserId = parseInt(user_id);
    if (!intUserId) {
        return res.status(404).json({ error: "Không tìm thấy ID!" });
    }
    const result = await getAllProductInCartService(intUserId);
    // console.log(products, quantity);
    // res.json({ message: "Thành công", data: { products, quantity } });
    res.json({ message: "Thành công", data: result });
});

export const updateCartItemQuantityController = catchAsync(async (req, res) => {
    const { userId, quantity } = req.body;
    const productId = req.params.id;
    if (!userId || !productId || !quantity) {
        return res.status(404).json({ error: "Không tìm thấy sản phẩm!" });
    }
    const intUserId = parseInt(userId);
    const intProductId = parseInt(productId);
    const result = await updateCartItemQuantityService(
        intUserId,
        intProductId,
        quantity,
    );
    if (!result) {
        return res.status(404).json({ error: "Cập nhật không thành công!" });
    }
    res.json({ message: "Thành công", data: result });
});
