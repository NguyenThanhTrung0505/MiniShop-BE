import { partial } from "zod/mini";
import db from "../config/db.js";
import prisma from "../utils/prisma.js";
export const getAllProductsService = async (
    page = 1,
    limit = 10,
    search = "",
) => {
    const pageNum = Number(page);
    const limitNum = Number(limit);
    const offset = (pageNum - 1) * limitNum;
    const rows = await prisma.products.findMany({
        where: {
            name: {
                contains: search,
            },
        },
        take: limitNum,
        skip: offset,
    });
    const totalRows = await prisma.products.count({
        where: {
            name: {
                contains: search,
            },
        },
    });
    const totalCount = totalRows;
    const totalPages = Math.ceil(totalCount / limitNum);
    return {
        data: rows,
        pagination: {
            totalItems: totalCount,
            totalPages: totalPages,
            currentPage: pageNum,
            limit: limitNum,
        },
    };
};
export const getNameProductsService = async (
    page = 1,
    limit = 10,
    search = "",
) => {
    const pageNum = Number(page);
    const limitNum = Number(limit);
    const offset = (pageNum - 1) * limitNum;
    const rows = await prisma.products.findMany({
        where: {
            name: {
                contains: search,
            },
        },
        select: {
            id: true,
            name: true,
        },
        take: limitNum,
        skip: offset,
    });
    const totalRows = await prisma.products.count({
        where: {
            name: {
                contains: search,
            },
        },
    });
    const totalCount = totalRows;
    const totalPages = Math.ceil(totalCount / limitNum);
    return {
        data: rows,
        pagination: {
            totalItems: totalCount,
            totalPages: totalPages,
            currentPage: pageNum,
            limit: limitNum,
        },
    };
};

export const getProductByIdService = async (id) => {
    return await prisma.products.findUnique({
        where: { id: Number(id) },
    });
};

export const createProductService = async (name, price, image_url) => {
    const result = await prisma.products.create({
        data: {
            name: name,
            price: price,
            image: image_url,
        },
    });
    return { id: result.id, name, price, image_url };
};
export const updateProductService = async (id, name, price, image_url) => {
    const intId = parseInt(id);
    if (image_url !== null) {
        const result = await prisma.products.update({
            where: {
                id: intId,
            },
            data: {
                name: name,
                price: price,
                image: image_url,
            },
        });
    } else {
        const result = await prisma.products.update({
            where: {
                id: intId,
            },
            data: {
                name: name,
                price: price,
            },
        });
    }
    return;
};
export const deleteProductService = async (id) => {
    const intId = parseInt(id);
    const result = await prisma.products.delete({
        where: {
            id: intId,
        },
    });
    return result;
};
