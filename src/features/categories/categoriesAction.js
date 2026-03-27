import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../api/axios";

// GET all
export const fetchCategories = createAsyncThunk(
    "categories/fetch",
    async (params = {}, { rejectWithValue }) => {
        try {
            const res = await api.get("/categories", { params });
            return res.data; // { total,page,limit,pages,items }
        } catch (err) {
            return rejectWithValue(
                err?.response?.data?.message || err?.message || "Failed to fetch categories"
            );
        }
    }
);

export const createCategory = createAsyncThunk(
    "categories/create",
    async (data, { rejectWithValue }) => {
        try {
            const res = await api.post("/categories", data);
            return res.data; // { message, category }
        } catch (err) {
            return rejectWithValue(
                err?.response?.data?.message || err?.message || "Failed to create category"
            );
        }
    }
);

export const updateCategory = createAsyncThunk(
    "categories/update",
    async ({ id, data }, { rejectWithValue }) => {
        try {
            const res = await api.patch(`/categories/${id}`, data);
            return res.data; // { message, category }
        } catch (err) {
            return rejectWithValue(
                err?.response?.data?.message || err?.message || "Failed to update category"
            );
        }
    }
);

export const deleteCategory = createAsyncThunk(
    "categories/delete",
    async (id, { rejectWithValue }) => {
        try {
            const res = await api.delete(`/categories/${id}`);
            return { id, ...res.data }; // { message, id }
        } catch (err) {
            return rejectWithValue(
                err?.response?.data?.message || err?.message || "Failed to delete category"
            );
        }
    }
);

// ✅ Upload / Replace image
export const uploadCategoryImage = createAsyncThunk(
    "categories/uploadImage",
    async ({ id, file }, { rejectWithValue }) => {
        try {
            const fd = new FormData();
            fd.append("image", file);

            const res = await api.patch(`/categories/${id}/image`, fd, {
                headers: { "Content-Type": "multipart/form-data" },
            });
            console.log(res);

            return res.data; // { message, category }
        } catch (err) {
            return rejectWithValue(
                err?.response?.data?.message || err?.message || "Failed to upload category image"
            );
        }
    }
);

// ✅ Remove image
export const removeCategoryImage = createAsyncThunk(
    "categories/removeImage",
    async (id, { rejectWithValue }) => {
        try {
            const res = await api.delete(`/categories/${id}/image`);
            return { id, ...res.data }; // { message, category } (لو السيرفر بيرجع category) أو {message}
        } catch (err) {
            return rejectWithValue(
                err?.response?.data?.message || err?.message || "Failed to remove category image"
            );
        }
    }
);
