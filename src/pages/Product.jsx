import { Alert, Box, Button, Stack, Typography } from "@mui/material";
import { useProductsQuery } from "../hooks/useProductsQuery";
import ProductsFilters from "../components/product/ProductsFilters";
import ProductsPagination from "../components/product/ProductsPagination";
import ProductsGrid from "../components/product/ProductsGrid";
import DynamicSnackbar from "../components/alerts/DynamicSnackbar";
import { useDispatch } from "react-redux";
import { clearAdminState } from "../features/product/productSlice";
import CreateProductDialog from "../components/product/CreateProductDialog";
import { useState } from "react";

const Product = () => {
  const {
    items,
    loading,
    error,
    results,
    totalPages,
    success,
    search,
    setSearch,
    sort,
    setSort,
    status,
    setStatus,
    currentPage,
    setCurrentPage,
    refetch
  } = useProductsQuery();
  const dispatch = useDispatch();

  const [openCreate, setOpenCreate] = useState(false);

  const handleCloseSnackbar = () => {
    dispatch(clearAdminState());
  };

  return (

    <Box>
      <DynamicSnackbar
        open={!!error}
        type="error"
        message={error}
        onClose={handleCloseSnackbar}
      />
      <DynamicSnackbar
        open={!!success}
        type="success"
        message={success}
        onClose={handleCloseSnackbar}
      />
      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="h5" fontWeight={900}>
          Products
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {results} items
        </Typography>
      </Stack>

      <ProductsFilters
        search={search}
        setSearch={setSearch}
        sort={sort}
        setSort={setSort}
        status={status}
        setStatus={setStatus}
      />

      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="h5" fontWeight={900}>
          Products
        </Typography>

        <Stack direction="row" alignItems="center" gap={2}>

          <Button variant="contained" onClick={() => setOpenCreate(true)}>
            Create Product
          </Button>
        </Stack>
      </Stack>

      <CreateProductDialog open={openCreate} onClose={() => setOpenCreate(false)} onSuccess={() => {
        setOpenCreate(false);
        setCurrentPage(1);   // لو أنت بتتحكم فيها من page، أو سيبها
        refetch();           // ✅ يجيب الداتا من السيرفر
      }} />
      <ProductsGrid items={items} />

      <ProductsPagination
        page={currentPage}
        totalPages={totalPages}
        onChange={setCurrentPage}
        disabled={loading}
      />

    </Box>
  );
};

export default Product;
