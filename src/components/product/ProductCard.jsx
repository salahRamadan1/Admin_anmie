import {
  Card,
  CardContent,
  Typography,
  Stack,
  Chip,
  Box,
  Button,
} from "@mui/material";
import ImageIcon from "@mui/icons-material/Image";
import ToggleProductButton from "./ToggleProductButton";
import { useNavigate } from "react-router-dom";
import VisibilityIcon from "@mui/icons-material/Visibility";
import Tooltip from "@mui/material/Tooltip";
const IMAGE_HEIGHT = 180;

const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const img = product?.images?.[0]?.url;

  return (
    <Card
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* ===== Image Container ===== */}
      <Box
        sx={{
          height: IMAGE_HEIGHT,
          width: "100%",
          bgcolor: "grey.100",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
        }}
      >
        {img ? (
          <Box
            component="img"
            src={img}
            alt={product.title}
            sx={{
              width: "100%",
              height: "100%",
              objectFit: "cover", // 🔥 أهم سطر
            }}
          />
        ) : (
          <Stack alignItems="center" spacing={1} color="text.secondary">
            <ImageIcon fontSize="large" />
            <Typography variant="caption">No Image</Typography>
          </Stack>
        )}
      </Box>

      {/* ===== Content ===== */}
      <CardContent sx={{ flexGrow: 1 }}>
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          gap={1}
        >
          <Typography fontWeight={700} noWrap>
            {product.title}
          </Typography>

          <Chip
            size="small"
            label={product.isActive ? "Active" : "Hidden"}
            color={product.isActive ? "success" : "default"}
          />
        </Stack>

        <Typography sx={{ mt: 1 }} fontWeight={700}>
          {product.priceAfterDiscount ?? product.price} EGP
        </Typography>

        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          sx={{ mt: 1 }}
        >
          <Typography variant="body2" color="text.secondary">
            Qty: {product.quantity}
          </Typography>

          <ToggleProductButton id={product._id} isActive={product.isActive} />
        </Stack>
        <Tooltip title={!product.isActive ? "Product is hidden" : "View product"}>
          <span>
            <Button
              fullWidth
              size="small"
              variant="outlined"
              startIcon={<VisibilityIcon />}
              sx={{ mt: 1 }}
              disabled={!product.isActive}
              onClick={() => navigate(`/products/${product._id}`)}
            >
              View
            </Button>
          </span>
        </Tooltip>
      </CardContent>
    </Card>
  );
};

export default ProductCard;
