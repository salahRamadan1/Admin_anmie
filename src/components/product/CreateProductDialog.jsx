// src/components/product/CreateProductDialog.jsx
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Stack,
  TextField,
  Autocomplete,
  FormControlLabel,
  Switch,
  Typography,
} from "@mui/material";
import { useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { createProduct } from "../../features/product/productAction";
import { clearAdminState } from "../../features/product/productSlice";
import CategorySelect from "../categories/CategorySelect";
import ProductTypeSelect from "./ProductTypeSelect";
import SizesSelect from "./SizesSelect";
import ColorsSelect from "./ColorsSelect";



const CreateProductDialog = ({ open, onClose, onSuccess }) => {
  const dispatch = useDispatch();

  // لو انت مخزن loading في product.admin عدّل السطر ده:
  const loading = useSelector((s) => s.product?.loading);

  const [form, setForm] = useState({
    title: "",
    description: "",
    type: "",
    price: "",
    priceAfterDiscount: "",
    quantity: "",
    category: "",
    sizes: [],   // ✅ array بدل string
    colors: [],  // ✅ array بدل string
    isActive: true,
  });

  const payload = useMemo(
    () => ({
      title: form.title.trim(),
      description: form.description,
      type: form.type,
      price: Number(form.price),
      priceAfterDiscount:
        form.priceAfterDiscount === "" ? undefined : Number(form.priceAfterDiscount),
      quantity: Number(form.quantity),
      category: form.category,
      sizes: form.sizes,     // ✅ جاهزة
      colors: form.colors,   // ✅ جاهزة
      isActive: form.isActive,
    }),
    [form]
  );

  const handleClose = () => {
    setForm({
      title: "",
      description: "",
      type: "",
      price: "",
      priceAfterDiscount: "",
      quantity: "",
      category: "",
      sizes: [],   // ✅ array بدل string
      colors: [],  // ✅ array بدل string
      isActive: true,
    })
    dispatch(clearAdminState());

    onClose?.();
  };

  const handleSubmit = async () => {
    console.log(payload);

    const res = await dispatch(createProduct(payload));
    console.log(res);

    if (createProduct.fulfilled.match(res)) {
      onSuccess?.();     // ✅ هنا
    }
  };
  const [openCreate, setOpenCreate] = useState(false);

  return (
    <>

      <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
        <DialogTitle>Create Product</DialogTitle>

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

            <FormControlLabel
              control={
                <Switch
                  checked={form.isActive}
                  onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
                />
              }
              label={form.isActive ? "Active" : "Hidden"}
            />
          </Stack>
        </DialogContent>

        <DialogActions>
          <Button onClick={handleClose} disabled={loading}>
            Cancel
          </Button>
          <Button onClick={handleSubmit} variant="contained" disabled={loading}>
            Create
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default CreateProductDialog;
