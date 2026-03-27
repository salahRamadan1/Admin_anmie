// src/components/product/UpdateProductDialog.jsx
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Stack,
  TextField,
  Autocomplete,
} from "@mui/material";
import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { updateProduct, fetchProductById } from "../../features/product/productAction";
import { clearAdminState } from "../../features/product/productSlice";
import CategorySelect from "../categories/CategorySelect";
import ProductTypeSelect from "./ProductTypeSelect";
import SizesSelect from "./SizesSelect";
import ColorsSelect from "./ColorsSelect";



const UpdateProductDialog = ({ open, onClose, product, onSuccess }) => {
  const dispatch = useDispatch();

  // ✅ عدّل المسار حسب slice عندك
  const loading = useSelector((s) => s.product?.admin?.loading);

  const [form, setForm] = useState({
    title: "",
    description: "",
    type: "",
    price: "",
    priceAfterDiscount: "",
    quantity: "",
    category: "",
    sizes: [],
    colors: [],
  });

  useEffect(() => {
    if (!product) return;

    setForm({
      title: product.title || "",
      description: product.description || "",
      type: product.type || "",
      price: product.price ?? "",
      priceAfterDiscount: product.priceAfterDiscount ?? "",
      quantity: product.quantity ?? "",
      category: product.category?._id || product.category || "",
      sizes: Array.isArray(product.sizes) ? product.sizes : [],
      colors: Array.isArray(product.colors) ? product.colors : [],
    });
  }, [product, open]);

  const payload = useMemo(
    () => ({
      title: form.title.trim(),
      description: form.description,
      type: form.type,
      price: form.price === "" ? undefined : Number(form.price),
      priceAfterDiscount:
        form.priceAfterDiscount === "" ? undefined : Number(form.priceAfterDiscount),
      quantity: form.quantity === "" ? undefined : Number(form.quantity),
      category: form.category || undefined,

      // ✅ arrays مباشرة
      sizes: form.sizes?.length ? form.sizes : undefined,
      colors: form.colors?.length ? form.colors : undefined,
    }),
    [form]
  );

  const handleClose = () => {
    dispatch(clearAdminState());
    onClose?.();
  };

  const handleSubmit = async () => {
    if (!product?._id) return;

    const res = await dispatch(updateProduct({ id: product._id, payload }));
    if (updateProduct.fulfilled.match(res)) {
      await dispatch(fetchProductById(product._id));
      onSuccess?.();
      handleClose();
    }
  };

  return (
    <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
      <DialogTitle>Update Product</DialogTitle>

      <DialogContent>
        <Stack gap={2} mt={1}>
          <TextField
            label="Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />

          <TextField
            label="Description"
            multiline
            minRows={3}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />

          <ProductTypeSelect
            value={form.type}
            onChange={(val) => setForm({ ...form, type: val })}
          />
          <TextField
            label="Price"
            type="number"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
          />

          <TextField
            label="Price After Discount"
            type="number"
            value={form.priceAfterDiscount}
            onChange={(e) => setForm({ ...form, priceAfterDiscount: e.target.value })}
          />

          <TextField
            label="Quantity"
            type="number"
            value={form.quantity}
            onChange={(e) => setForm({ ...form, quantity: e.target.value })}
          />

          {/* ✅ Category Select */}
          <CategorySelect
            value={form.category}
            onChange={(catId) => setForm({ ...form, category: catId })}
          />

          {/* ✅ Sizes Multi Select */}
          <SizesSelect
            value={form.sizes}
            onChange={(sizes) => setForm({ ...form, sizes })}
          />

          {/* ✅ Colors Multi Select */}
          <ColorsSelect
            value={form.colors}
            onChange={(colors) => setForm({ ...form, colors })}
          />
        </Stack>
      </DialogContent>

      <DialogActions>
        <Button onClick={handleClose} disabled={loading}>
          Cancel
        </Button>
        <Button onClick={handleSubmit} variant="contained" disabled={loading}>
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default UpdateProductDialog;
