import { createSlice } from "@reduxjs/toolkit";
import {
  fetchCategories,
  createCategory,
  updateCategory,
  deleteCategory,
  uploadCategoryImage,
  removeCategoryImage,
} from "./categoriesAction";

const updateItemInList = (items, updated) => {
  if (!updated?._id) return items;
  const idx = items.findIndex((x) => x._id === updated._id);
  if (idx === -1) return items;
  const copy = [...items];
  copy[idx] = updated;
  return copy;
};

const categoriesSlice = createSlice({
  name: "categories",
  initialState: {
    items: [],
    total: 0,
    page: 1,
    pages: 1,
    limit: 10,

    loadingList: false,
    loadingSubmit: false,
    error: null,
  },
  reducers: {
    clearCategoriesError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // LIST
      .addCase(fetchCategories.pending, (state) => {
        state.loadingList = true;
        state.error = null;
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.loadingList = false;
        state.items = action.payload?.items || [];
        state.total = action.payload?.total || 0;
        state.page = action.payload?.page || 1;
        state.pages = action.payload?.pages || 1;
        state.limit = action.payload?.limit || 10;
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.loadingList = false;
        state.error = action.payload || "Failed to fetch categories";
      })

      // CREATE
      .addCase(createCategory.pending, (state) => {
        state.loadingSubmit = true;
        state.error = null;
      })
      .addCase(createCategory.fulfilled, (state, action) => {
        state.loadingSubmit = false;

        // ✅ ضيف العنصر في القائمة فورًا (لو الصفحة الأولى)
        const newCat = action.payload?.category;
        if (newCat) {
          state.items = [newCat, ...state.items];
          state.total += 1;
        }
      })
      .addCase(createCategory.rejected, (state, action) => {
        state.loadingSubmit = false;
        state.error = action.payload || "Failed to create category";
      })

      // UPDATE
      .addCase(updateCategory.pending, (state) => {
        state.loadingSubmit = true;
        state.error = null;
      })
      .addCase(updateCategory.fulfilled, (state, action) => {
        state.loadingSubmit = false;
        const updated = action.payload?.category;
        if (updated) state.items = updateItemInList(state.items, updated);
      })
      .addCase(updateCategory.rejected, (state, action) => {
        state.loadingSubmit = false;
        state.error = action.payload || "Failed to update category";
      })

      // DELETE
      .addCase(deleteCategory.pending, (state) => {
        state.loadingSubmit = true;
        state.error = null;
      })
      .addCase(deleteCategory.fulfilled, (state, action) => {
        state.loadingSubmit = false;
        state.items = state.items.filter((c) => c._id !== action.payload.id);
        state.total = Math.max(state.total - 1, 0);
      })
      .addCase(deleteCategory.rejected, (state, action) => {
        state.loadingSubmit = false;
        state.error = action.payload || "Failed to delete category";
      })

      // ✅ UPLOAD IMAGE
      .addCase(uploadCategoryImage.pending, (state) => {
        state.loadingSubmit = true;
        state.error = null;
      })
      .addCase(uploadCategoryImage.fulfilled, (state, action) => {
        state.loadingSubmit = false;
        const updated = action.payload?.category;
        if (updated) state.items = updateItemInList(state.items, updated);
      })
      .addCase(uploadCategoryImage.rejected, (state, action) => {
        state.loadingSubmit = false;
        state.error = action.payload || "Failed to upload category image";
      })

      // ✅ REMOVE IMAGE
      .addCase(removeCategoryImage.pending, (state) => {
        state.loadingSubmit = true;
        state.error = null;
      })
      .addCase(removeCategoryImage.fulfilled, (state, action) => {
        state.loadingSubmit = false;

        // السيرفر عندك بيرجع { message, category } في الأفضل
        const updated = action.payload?.category;
        if (updated) {
          state.items = updateItemInList(state.items, updated);
        } else {
          // fallback: لو السيرفر رجّع message بس، نخلي الصورة فاضية محليًا
          const id = action.payload?.id;
          if (id) {
            const idx = state.items.findIndex((x) => x._id === id);
            if (idx !== -1) {
              state.items[idx] = {
                ...state.items[idx],
                image: { url: "", publicId: "" },
              };
            }
          }
        }
      })
      .addCase(removeCategoryImage.rejected, (state, action) => {
        state.loadingSubmit = false;
        state.error = action.payload || "Failed to remove category image";
      });
  },
});

export const { clearCategoriesError } = categoriesSlice.actions;
export default categoriesSlice.reducer;
