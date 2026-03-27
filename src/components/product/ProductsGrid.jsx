import { Grid } from "@mui/material";
import ProductCard from "./ProductCard";

const ProductsGrid = ({ items }) => {
  return (
    <Grid container spacing={{ xs: 2, md: 3 }} columns={{ xs: 12, sm: 12, md: 12 }}>
      {items.map((p) => (
        <Grid key={p?._id}     size={{ xs: 12, sm: 4, md: 3 }}>
          <ProductCard product={p} />
        </Grid>
      ))}
    </Grid>
  );
};

export default ProductsGrid;
