// src/pages/ProductDetails.jsx
import { useEffect, useMemo, useState } from "react";
import {
  Alert,
  Box,
  Chip,
  Stack,
  Typography,
  Card,
  CardContent,
  Divider,
  Rating,
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { fetchProductById } from "../features/product/productAction";
import ToggleProductButton from "../components/product/ToggleProductButton";
import ProductImagesManager from "../components/product/ProductImagesManager";
import UpdateProductDialog from "../components/product/UpdateProductDialog";
import EditProductButton from "../components/product/EditProductButton";

const InfoRow = ({ label, value }) => (
  <Stack direction="row" justifyContent="space-between" alignItems="center" gap={2}>
    <Typography variant="body2" color="text.secondary">
      {label}
    </Typography>
    <Typography fontWeight={700} sx={{ textAlign: "right" }}>
      {value ?? "-"}
    </Typography>
  </Stack>
);

const ProductDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { item, loading, error } = useSelector((s) => s.product.details);

  const [openEdit, setOpenEdit] = useState(false);

  useEffect(() => {
    dispatch(fetchProductById(id));
  }, [dispatch, id]);

  const finalPrice = useMemo(() => {
    if (!item) return 0;
    return item.priceAfterDiscount ?? item.price;
  }, [item]);

  const hasDiscount = useMemo(() => {
    if (!item) return false;
    return item.priceAfterDiscount != null && item.priceAfterDiscount < item.price;
  }, [item]);

  if (loading) return <Typography>Loading...</Typography>;
  if (error) return <Alert severity="error">{error}</Alert>;
  if (!item) return null;

  return (
    <Box>
      {/* ===== Header ===== */}
      <Stack
        direction={{ xs: "column", md: "row" }}
        justifyContent="space-between"
        alignItems={{ xs: "flex-start", md: "center" }}
        mb={2}
        gap={2}
      >
        <Box>
          <Typography variant="h5" fontWeight={900}>
            {item.title}
          </Typography>

          <Stack direction="row" gap={1} mt={1} alignItems="center" flexWrap="wrap">
            <Chip
              label={item.isActive ? "Active" : "Hidden"}
              color={item.isActive ? "success" : "default"}
              size="small"
            />
            <ToggleProductButton id={item._id} isActive={item.isActive} />

            {/* Rating */}
            <Stack direction="row" alignItems="center" gap={1} sx={{ ml: 1 }}>
              <Rating
                value={Number(item.ratingsAverage || 0)}
                precision={0.5}
                readOnly
                size="small"
              />
              <Typography variant="body2" color="text.secondary">
                {Number(item.ratingsAverage || 0).toFixed(1)}
              </Typography>
            </Stack>
          </Stack>
        </Box>

        <EditProductButton onClick={() => setOpenEdit(true)} />
      </Stack>

      {/* ===== Top Cards ===== */}
      <Stack direction={{ xs: "column", md: "row" }} gap={2}>
        {/* Main Info */}
        <Card sx={{ flex: 1 }}>
          <CardContent>
            <Typography fontWeight={900} mb={1}>
              Main Info
            </Typography>

            <Stack gap={1.2}>
              <InfoRow label="Type" value={item.type} />
              {/* اختياري لو عندك category populated */}
              <InfoRow
                label="Category"
                value={item.category?.name || item.category || "-"}
              />

              <Divider />

              <InfoRow
                label="Price"
                value={`${item.price ?? "-"} EGP`}
              />

              <InfoRow
                label="Price After Discount"
                value={
                  item.priceAfterDiscount != null
                    ? `${item.priceAfterDiscount} EGP`
                    : "-"
                }
              />

              <InfoRow
                label="Final Price"
                value={`${finalPrice} EGP`}
              />

              {hasDiscount && (
                <InfoRow
                  label="Discount"
                  value={`${Math.round(((item.price - item.priceAfterDiscount) / item.price) * 100)}%`}
                />
              )}

              <Divider />

              <InfoRow label="Quantity" value={item.quantity} />
              <InfoRow label="Sold" value={item.sold ?? 0} />
            </Stack>
          </CardContent>
        </Card>

        {/* Variants */}
        <Card sx={{ flex: 1 }}>
          <CardContent>
            <Typography fontWeight={900} mb={1}>
              Variants
            </Typography>

            <Typography variant="body2" color="text.secondary" mb={1}>
              Sizes
            </Typography>
            <Stack direction="row" gap={1} flexWrap="wrap" mb={2}>
              {(item.sizes || []).length ? (
                item.sizes.map((s) => <Chip key={s} label={s} size="small" />)
              ) : (
                <Chip label="No sizes" size="small" variant="outlined" />
              )}
            </Stack>

            <Typography variant="body2" color="text.secondary" mb={1}>
              Colors
            </Typography>
            <Stack direction="row" gap={1} flexWrap="wrap">
              {(item.colors || []).length ? (
                item.colors.map((c) => (
                  <Chip key={c} label={c} size="small" />
                ))
              ) : (
                <Chip label="No colors" size="small" variant="outlined" />
              )}
            </Stack>
          </CardContent>
        </Card>
      </Stack>

      {/* Description */}
      <Card sx={{ mt: 2 }}>
        <CardContent>
          <Typography fontWeight={900} mb={1}>
            Description
          </Typography>
          <Typography color="text.secondary">
            {item.description || "No description"}
          </Typography>
        </CardContent>
      </Card>

      {/* Images Manager */}
      <Box sx={{ mt: 3 }}>
        <ProductImagesManager productId={item._id} images={item.images || []} />
      </Box>

      <UpdateProductDialog
        open={openEdit}
        onClose={() => setOpenEdit(false)}
        product={item}
      />
    </Box>
  );
};

export default ProductDetails;
