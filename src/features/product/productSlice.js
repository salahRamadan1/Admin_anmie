// src/features/product/productSlice.js
import { createSlice } from "@reduxjs/toolkit";
import {
  fetchProducts,
  fetchProductById,
  toggleProductStatus,
  createProduct,
  updateProduct,
  addProductImages,
  replaceOneProductImage,
  deleteProductImage,
} from "./productAction";

const initialState = {
  list: { items: [], page: 1, limit: 12, results: 0, loading: false, error: null },
  details: { item: null, loading: false, error: null },
  toggleLoadingIds: {},
  admin: { loading: false, error: null, success: null }, // create/update/images

};

const productSlice = createSlice({
  name: "product",
  initialState,
  reducers: {
    clearAdminState: (state) => {
      state.admin.loading = false;
      state.admin.error = null;
      state.admin.success = null;
    },
  },
  extraReducers: (builder) => {
    builder

      // ================= LIST =================
      .addCase(fetchProducts.pending, (state) => {
        state.list.loading = true;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.list.loading = false;
        state.list.results = action.payload.results
        state.list.items = action.payload.data;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.list.loading = false;
        state.list.error = action.payload;
      })

      // ================= DETAILS =================
      .addCase(fetchProductById.pending, (state) => {
        state.details.loading = true;
        state.details.error = null;
        state.details.item = null; // ✅ مهم عشان مايبقاش فيه state قديم
      })
      .addCase(fetchProductById.fulfilled, (state, action) => {
        state.details.loading = false;
        state.details.item = action.payload;
      })
      .addCase(fetchProductById.rejected, (state, action) => {
        state.details.loading = false;
        state.details.error = action.payload;
      })

      // ================= TOGGLE =================
      .addCase(toggleProductStatus.pending, (state, action) => {
        state.toggleLoadingIds[action.meta.arg] = true;
      })
      .addCase(toggleProductStatus.fulfilled, (state, action) => {
        const { _id, isActive } = action.payload;
        state.toggleLoadingIds[_id] = false;

        const p = state.list.items.find((x) => x._id === _id);
        if (p) p.isActive = isActive;

        if (state.details.item?._id === _id) {
          state.details.item.isActive = isActive;
        }
      })
      .addCase(toggleProductStatus.rejected, (state, action) => {
        state.toggleLoadingIds[action.meta.arg] = false;
        state.list.error = action.payload;
      })

      // ================= CREATE =================
      .addCase(createProduct.pending, (state) => {
        state.admin.loading = true;
      })
      .addCase(createProduct.fulfilled, (state, action) => {
        state.admin.loading = false;
        state.list.items.unshift(action.payload.data);
        const created = action.payload;
        // ✅ تأكد إنه Product حقيقي
        if (created && created._id) {
          state.list.items = [created, ...(state.list.items || [])];
          state.admin.success = "Product created successfully";
        }


      })
      .addCase(createProduct.rejected, (state, action) => {
        state.admin.loading = false;
        state.admin.error = action.payload;
      })

      // ================= UPDATE =================
      .addCase(updateProduct.fulfilled, (state, action) => {
        const updated = action.payload;
        const idx = state.list.items.findIndex((x) => x._id === updated._id);
        if (idx !== -1) state.list.items[idx] = updated;
        if (state.details.item?._id === updated._id) {
          state.details.item = updated;
        }
      })

      // ================= IMAGES =================
      .addCase(addProductImages.fulfilled, (state, action) => {
        if (state.details.item?._id === action.payload.id) {
          state.details.item.images = action.payload.images;
        }
      })
      .addCase(replaceOneProductImage.fulfilled, (state, action) => {
        if (state.details.item?._id === action.payload.id) {
          state.details.item.images = action.payload.images;
        }
      })
      .addCase(deleteProductImage.fulfilled, (state, action) => {
        if (state.details.item?._id === action.payload.id) {
          state.details.item.images = action.payload.images;
        }
      });
  }

});

export const { clearAdminState } = productSlice.actions;
export default productSlice.reducer;
