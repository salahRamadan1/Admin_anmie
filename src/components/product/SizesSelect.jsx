import { Autocomplete, Chip, TextField } from "@mui/material";
import { PRODUCT_SIZES } from "../../constants/productOptions";

const SizesSelect = ({ value = [], onChange, label = "Sizes" }) => {
  return (
    <Autocomplete
      multiple
      freeSolo
      options={PRODUCT_SIZES}
      value={value}
      onChange={(_, newValue) =>
        onChange(newValue.map((x) => String(x).trim()).filter(Boolean))
      }
      renderTags={(tagValue, getTagProps) =>
        tagValue.map((option, index) => (
          <Chip label={option} size="small" {...getTagProps({ index })} key={option} />
        ))
      }
      renderInput={(params) => (
        <TextField {...params} label={label} placeholder="Choose or type sizes..." />
      )}
    />
  );
};

export default SizesSelect;
    