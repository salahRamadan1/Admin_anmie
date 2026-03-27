import { Pagination, Stack, Typography } from "@mui/material";

const ProductsPagination = ({ page, totalPages, onChange, disabled }) => {
  return (
    <Stack alignItems="center" mt={3} gap={1}>
      <Pagination
        count={totalPages}
        page={page}
        onChange={(_, value) => onChange(value)}
        disabled={disabled}
        shape="rounded"
      />
      <Typography variant="body2" color="text.secondary">
        Page {page} of {totalPages}
      </Typography>
    </Stack>
  );
};

export default ProductsPagination;
