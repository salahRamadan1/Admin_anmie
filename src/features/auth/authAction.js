import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../api/axios";

export const login = createAsyncThunk(
    "auth/login",
    async (data, { rejectWithValue }) => {
        try {
            const res = await api.post("/auth/login", data);
            console.log(res);

            // ✅ احفظ التوكن لو موجود
            if (res.data?.token) {
                localStorage.setItem("token", res.data.token);
            }

            return res.data;
        } catch (err) {
            const msg =
                err?.response?.data?.message ||
                err?.message ||
                "Something went wrong";
            return rejectWithValue(msg);
        }
    }
);
