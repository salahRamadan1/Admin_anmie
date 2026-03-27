// src/components/product/ProductImagesManager.jsx
import { CircularProgress, Backdrop, Box, Card, CardMedia, Stack, Typography, Alert, Chip } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { addProductImages, deleteProductImage, replaceOneProductImage } from "../../features/product/productAction";
import AddImagesButton from "./AddImagesButton";
import ReplaceImageButton from "./ReplaceImageButton";
import DeleteImageButton from "./DeleteImageButton";
import { useState } from "react";

const ProductImagesManager = ({ productId, images = [] }) => {
  const [loadingImageId, setLoadingImageId] = useState(null);
  const dispatch = useDispatch();
  const { loading } = useSelector((s) => s.product);

  const handleAdd = (files) => {
    dispatch(addProductImages({ id: productId, files }));
  };

  const handleReplace = async (publicId, file) => {
    setLoadingImageId(publicId);
    await dispatch(replaceOneProductImage({ id: productId, oldPublicId: publicId, file }));
    setLoadingImageId(null);
  };

  const handleDelete = async (publicId) => {
    setLoadingImageId(publicId);
    await dispatch(deleteProductImage({ id: productId, publicId }));
    setLoadingImageId(null);
  };
  return (
    <Box sx={{ position: "relative" }}>
      {/* Overlay */}
      <Backdrop
        open={loading}
        sx={{
          position: "absolute",
          zIndex: 2,
          color: "#fff",
          bgcolor: "rgba(0,0,0,0.35)",
        }}
      >
        <Stack alignItems="center" gap={1}>
          <CircularProgress color="inherit" />
          <Typography variant="body2">Processing images…</Typography>
        </Stack>
      </Backdrop>

      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>

        <Typography fontWeight={800}>Images</Typography>
        {images?.length >= 6 && (
          <Chip size="small" color="warning" label="Max 6 images" />
        )}
        {loading ? <CircularProgress size={18} /> :
          <AddImagesButton  disabled={loading || images?.length >= 6} onSelectFiles={handleAdd} />
        }

      </Stack>

      <Stack direction="row" flexWrap="wrap" gap={2}>
        {images.map((img) => (
          <Card key={img.publicId} sx={{ width: 220, position: "relative" }}>
            {loadingImageId === img.publicId && (
              <Box
                sx={{
                  position: "absolute",
                  inset: 0,
                  bgcolor: "rgba(0,0,0,0.35)",
                  zIndex: 1,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <CircularProgress size={32} />
              </Box>
            )}

            <CardMedia component="img" height="160" image={img.url} alt="product" />
            <Stack direction="row" gap={1} p={1}>
              <ReplaceImageButton
                disabled={loading || loadingImageId === img.publicId}
                onSelectFile={(file) => handleReplace(img.publicId, file)}
              />
              <DeleteImageButton
                disabled={loading || loadingImageId === img.publicId}
                onClick={() => handleDelete(img.publicId)}
              />
            </Stack>
          </Card>

        ))}
      </Stack>
    </Box>
  );
};

export default ProductImagesManager;
