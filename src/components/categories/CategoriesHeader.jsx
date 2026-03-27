import { Box, Stack, Typography, Button } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";

export default function CategoriesHeader({ onAdd }) {
  return (
    <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
      <Box>
        <Typography variant="h5" fontWeight={800}>
          Categories
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Manage categories (add / edit / delete)
        </Typography>
      </Box>

      <Button variant="contained" startIcon={<AddIcon />} onClick={onAdd}>
        Add Category
      </Button>
    </Stack>
  );
}
