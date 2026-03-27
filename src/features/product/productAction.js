// src/features/product/productAction.js
import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../api/axios";

const getErrMsg = (err) =>
  err?.response?.data?.message || err?.message || "Something went wrong";

// ✅ GET //products
export const fetchProducts = createAsyncThunk(
  "product/fetchProducts",
  async (params, thunkAPI) => {
    try {
      const { data } = await api.get("/products", { params }); // انت كاتب baseURL من env
      return data; // {status,page,limit,results,data}
    } catch (err) {
      return thunkAPI.rejectWithValue(getErrMsg(err));
    }
  }
);

// ✅ GET //products/:id
export const fetchProductById = createAsyncThunk(
  "product/fetchProductById",
  async (id, thunkAPI) => {
    try {
      const { data } = await api.get(`/products/${id}`);
      return data.data; // product
    } catch (err) {
      return thunkAPI.rejectWithValue(getErrMsg(err));
    }
  }
);

// ✅ PATCH //products/:id/toggle
export const toggleProductStatus = createAsyncThunk(
  "product/toggleProductStatus",
  async (id, thunkAPI) => {
    try {
      const { data } = await api.patch(`/products/${id}/toggle`);
      return data.data; // {_id,isActive}
    } catch (err) {
      return thunkAPI.rejectWithValue(getErrMsg(err));
    }
  }
);
// ✅ POST //products
export const createProduct = createAsyncThunk(
  "product/createProduct",
  async (payload, thunkAPI) => {
    try {
      const res = await api.post("/products", payload);
      console.log(res);

      // ✅ الباك بيرجع: { status, message, data: product }
      return res.data; // <-- أهم سطر
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err?.response?.data?.message || "Create product failed"
      );
    }
  }
);

// ✅ PUT //products/:id
export const updateProduct = createAsyncThunk(
  "product/updateProduct",
  async ({ id, payload }, thunkAPI) => {
    try {
      const { data } = await api.put(`/products/${id}`, payload);
      return data.data; // updated product
    } catch (err) {
      return thunkAPI.rejectWithValue(getErrMsg(err));
    }
  }
);

// ✅ POST //products/:id/images  (FormData multiple)
export const addProductImages = createAsyncThunk(
  "product/addProductImages",
  async ({ id, files }, thunkAPI) => {
    try {
      const formData = new FormData();
      files.forEach((f) => formData.append("images", f)); // <-- عدّل لو اسم الحقل مختلف

      const { data } = await api.post(`/products/${id}/images`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      return { id, images: data.data }; // images array
    } catch (err) {
      return thunkAPI.rejectWithValue(getErrMsg(err));
    }
  }
);

// ✅ PUT //products/:id/images/replace-one  (FormData single + oldPublicId)
export const replaceOneProductImage = createAsyncThunk(
  "product/replaceOneProductImage",
  async ({ id, oldPublicId, file }, thunkAPI) => {
    try {
      const formData = new FormData();
      formData.append("image", file); // <-- عدّل لو اسم الحقل مختلف
      formData.append("oldPublicId", oldPublicId);

      const { data } = await api.put(
        `/products/${id}/images/replace-one`,
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      return { id, images: data.data };
    } catch (err) {
      return thunkAPI.rejectWithValue(getErrMsg(err));
    }
  }
);

// ✅ DELETE //products/:id/images  (body: {publicId})
export const deleteProductImage = createAsyncThunk(
  "product/deleteProductImage",
  async ({ id, publicId }, thunkAPI) => {
    try {
      const { data } = await api.delete(`/products/${id}/images`, {
        data: { publicId },
      });
      return { id, images: data.data };
    } catch (err) {
      return thunkAPI.rejectWithValue(getErrMsg(err));
    }
  }
);