import {
    createProductService,
    deleteProductService,
    getAllProductsService,
    getProductByIdService,
    updateProductService,
    getNameProductsService,
} from "../services/productService.js";
import { catchAsync } from "../utils/catchAsync.js";
export const getAllProducts = catchAsync(async (req, res) => {
    const page = req.query.page || 1;
    const limit = req.query.limit || 10;
    const search = req.query.search || "";
    const data = await getAllProductsService(page, limit, search);
    res.json({ message: "Thành công", data: data });
});
export const getNameProducts = catchAsync(async (req, res) => {
    const page = req.query.page || 1;
    const limit = req.query.limit || 10;
    const search = req.query.search || "";
    const data = await getNameProductsService(page, limit, search);
    res.json({ message: "Thành công", data: data });
});

export const getProductById = catchAsync(async (req, res) => {
    const productId = req.params.id;
    const product = await getProductByIdService(productId);
    if (!product) {
        return res.status(404).json({ error: "Không tìm thấy sản phẩm!" });
    }
    res.json({ message: "Thành công", data: product });
});

export const createProduct = catchAsync(async (req, res) => {
    const { name, price } = req.body;
    const imageUrl = req.file ? req.file.filename : null;
    if (!name || !price) {
        return res
            .status(404)
            .json({ error: "Tên và Giá sản phẩm là bắt buộc!" });
    }
    if (!imageUrl) {
        return res.status(404).json({ error: "Ảnh sản phẩm là bắt buộc!" });
    }
    const newProduct = await createProductService(name, price, imageUrl);
    res.status(201).json({ message: "Đã tạo sản phẩm", data: newProduct });
});

export const changeProductById = catchAsync(async (req, res) => {
    const productId = req.params.id;
    const { name, price } = req.body;
    const imageUrl = req.file ? req.file.filename : null;
    if (!name || !price) {
        return res
            .status(404)
            .json({ error: "Tên và Giá sản phẩm là bắt buộc!" });
    }
    const updateProduct = await updateProductService(
        productId,
        name,
        price,
        imageUrl,
    );
    res.status(201).json({
        message: "Đã cập nhật sản phẩm",
        updataId: productId,
    });
});

export const deleteProduct = catchAsync(async (req, res) => {
    const productId = req.params.id;
    const isDelete = await deleteProductService(productId);
    if (!isDelete) {
        return res
            .status(404)
            .json({ error: "Sản phẩm không tồn tại để xóa!" });
    }
    res.json({
        message: "Đã xóa sản phẩm thành công",
        deleteId: productId,
    });
});
