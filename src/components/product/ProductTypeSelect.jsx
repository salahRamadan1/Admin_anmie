import { TextField, MenuItem } from "@mui/material";
import { PRODUCT_TYPES } from "../../constants/productOptions";

const ProductTypeSelect = ({ value, onChange }) => {
  return (
    <TextField
      select
      label="Type"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      fullWidth
    >
      {PRODUCT_TYPES.map((t) => (
        <MenuItem key={t.value} value={t.value}>
          {t.label}
        </MenuItem>
      ))}
    </TextField>
  );
};

export default ProductTypeSelect;
