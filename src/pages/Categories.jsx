import { Box, Paper, Stack, Pagination, Alert } from "@mui/material";
import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchCategories,
  createCategory,
  updateCategory,
  deleteCategory,
  uploadCategoryImage,
  removeCategoryImage,
} from "../features/categories/categoriesAction";
import { clearCategoriesError } from "../features/categories/categoriesSlice";

import CategoriesHeader from "../components/categories/CategoriesHeader";
import CategoriesFilters from "../components/categories/CategoriesFilters";
import CategoriesTable from "../components/categories/CategoriesTable";
import CategoryFormDialog from "../components/categories/CategoryFormDialog";
import ConfirmDeleteDialog from "../components/categories/ConfirmDeleteDialog";

export default function Categories() {
  const dispatch = useDispatch();
  const { items, total, page, pages, limit, loadingList, loadingSubmit, error } =
    useSelector((s) => s.categories);

  const [keyword, setKeyword] = useState("");
  const [activeOnly, setActiveOnly] = useState(false);

  const [openForm, setOpenForm] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);

  const [editing, setEditing] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const [form, setForm] = useState({ name: "", order: 0, isActive: true });

  const queryParams = useMemo(() => {
    const params = { page, limit, sort: "order" };
    if (keyword.trim()) params.keyword = keyword.trim();
    if (activeOnly) params.isActive = true;
    return params;
  }, [page, limit, keyword, activeOnly]);

  useEffect(() => {
    dispatch(fetchCategories(queryParams));
  }, [dispatch, queryParams]);

  const openAdd = () => {
    dispatch(clearCategoriesError());
    setEditing(null);
    setForm({ name: "", order: 0, isActive: true });
    setOpenForm(true);
  };

  const openEdit = (cat) => {
    dispatch(clearCategoriesError());
    setEditing(cat);
    setForm({
      name: cat.name || "",
      order: cat.order ?? 0,
      isActive: !!cat.isActive,
    });
    setOpenForm(true);
  };

  const submitForm = async () => {
    if (!form.name.trim()) return;

    const payload = { ...form, name: form.name.trim() };

    if (editing?._id) {
      const res = await dispatch(updateCategory({ id: editing._id, data: payload }));
      if (res.type.endsWith("/fulfilled")) setOpenForm(false);
    } else {
      const res = await dispatch(createCategory(payload));
      if (res.type.endsWith("/fulfilled")) setOpenForm(false);
    }
  };

  const askDelete = (cat) => {
    dispatch(clearCategoriesError());
    setDeleteTarget(cat);
    setOpenDelete(true);
  };

  const confirmDelete = async () => {
    if (!deleteTarget?._id) return;
    const res = await dispatch(deleteCategory(deleteTarget._id));
    if (res.type.endsWith("/fulfilled")) {
      setOpenDelete(false);
      setDeleteTarget(null);
      dispatch(fetchCategories({ ...queryParams, page: 1 }));
    }
  };

  const handleUploadImage = async (file) => {
    if (!editing?._id || !file) return;
    return dispatch(uploadCategoryImage({ id: editing._id, file }));
  };

  const handleRemoveImage = async () => {
    if (!editing?._id) return;
    return dispatch(removeCategoryImage(editing._id));
  };

  const handlePageChange = (_, newPage) => {
    dispatch(fetchCategories({ ...queryParams, page: newPage }));
  };

  return (
    <Box>
      <CategoriesHeader onAdd={openAdd} />

      <Paper sx={{ p: 2, borderRadius: 3 }}>
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <CategoriesFilters
          keyword={keyword}
          setKeyword={setKeyword}
          activeOnly={activeOnly}
          setActiveOnly={setActiveOnly}
          total={total}
        />

        <CategoriesTable
          items={items}
          loading={loadingList}
          loadingSubmit={loadingSubmit}
          onEdit={openEdit}
          onDelete={askDelete}
        />

        <Stack direction="row" justifyContent="center" sx={{ mt: 2 }}>
          <Pagination count={Math.max(pages, 1)} page={page} onChange={handlePageChange} />
        </Stack>
      </Paper>

      <CategoryFormDialog
        open={openForm}
        onClose={() => setOpenForm(false)}
        editing={editing}
        form={form}
        setForm={setForm}
        loadingSubmit={loadingSubmit}
        onSubmit={submitForm}
        onUploadImage={handleUploadImage}
        onRemoveImage={handleRemoveImage}
      />

      <ConfirmDeleteDialog
        open={openDelete}
        onClose={() => setOpenDelete(false)}
        loadingSubmit={loadingSubmit}
        targetName={deleteTarget?.name}
        onConfirm={confirmDelete}
      />
    </Box>
  );
}
