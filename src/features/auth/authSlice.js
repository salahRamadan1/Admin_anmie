import { createSlice } from "@reduxjs/toolkit";
 import { jwtDecode } from "jwt-decode";
import { login } from "./authAction";

const safeDecode = (token) => {
    try {
        return token ? jwtDecode(token) : null;
    } catch {
        return null;
    }
};

const initialToken = localStorage.getItem("token");

const authSlice = createSlice({
    name: "auth",
    initialState: {
        user: safeDecode(initialToken),
        token: initialToken || null,

        loadingLogIn: false,
        errorLogInNetWork: null,
        errorLogIn: null,
        errorLogInEmail: null,
        errorLogInPassword: null,
    },
    reducers: {
        logout: (state) => {
            state.user = null;
            state.token = null;
            localStorage.removeItem("token");
        },
        clearLoginErrors: (state) => {
            state.errorLogInNetWork = null;
            state.errorLogIn = null;
            state.errorLogInEmail = null;
            state.errorLogInPassword = null;
        },
    },
    extraReducers: (builder) => {
        builder
            // LOGIN
            .addCase(login.pending, (state) => {
                state.loadingLogIn = true;

                // صفّر أخطاء اللوجين
                state.errorLogInNetWork = null;
                state.errorLogIn = null;
                state.errorLogInEmail = null;
                state.errorLogInPassword = null;
            })
            .addCase(login.fulfilled, (state, action) => {
                state.loadingLogIn = false;

                // ✅ لو السيرفر بيرجع token
                const token = action.payload?.token;

                if (!token) {
                    state.errorLogIn = action.payload?.message || "Login failed";
                    return;
                }

                localStorage.setItem("token", token);
                state.token = token;
                state.user = safeDecode(token);
            })
            .addCase(login.rejected, (state, action) => {
                state.loadingLogIn = false;

                // action.payload غالبًا string (من rejectWithValue)
                const msg = action.payload || "Network error occurred during login";

                // لو بتحب تميز بين network و wrong credentials:
                state.errorLogInNetWork = msg;
            });
    },
});

export const { logout, clearLoginErrors } = authSlice.actions;

// selector مساعد
export const selectIsAuthenticated = (state) => Boolean(state.auth.token);

export default authSlice.reducer;
