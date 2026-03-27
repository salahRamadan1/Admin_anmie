import { Autocomplete, Box, Chip, Stack, TextField, Typography } from "@mui/material";
import { PRODUCT_COLORS } from "../../constants/productOptions";

const colorDot = (name) => {
  const map = {
    Black: "#000",
    White: "#fff",
    Gray: "#9e9e9e",
    Red: "#f44336",
    Blue: "#2196f3",
    Green: "#4caf50",
    Yellow: "#ffeb3b",
    Pink: "#e91e63",
    Purple: "#9c27b0",
    Brown: "#795548",
  };
  return map[name] || "#bdbdbd";
};

const ColorsSelect = ({ value = [], onChange, label = "Colors" }) => {
  return (
    <Autocomplete
      multiple
      freeSolo
      options={PRODUCT_COLORS}
      value={value}
      onChange={(_, newValue) =>
        onChange(newValue.map((x) => String(x).trim()).filter(Boolean))
      }
      renderOption={(props, option) => (
        <li {...props} key={option}>
          <Stack direction="row" alignItems="center" gap={1}>
            <Box
              sx={{
                width: 14,
                height: 14,
                borderRadius: "50%",
                bgcolor: colorDot(option),
                border: "1px solid",
                borderColor: "divider",
              }}
            />
            <Typography variant="body2">{option}</Typography>
          </Stack>
        </li>
      )}
      renderTags={(tagValue, getTagProps) =>
        tagValue.map((option, index) => (
          <Chip
            label={option}
            size="small"
            {...getTagProps({ index })}
            key={option}
            icon={
              <Box
                sx={{
                  width: 10,
                  height: 10,
                  borderRadius: "50%",
                  bgcolor: colorDot(option),
                  border: "1px solid",
                  borderColor: "divider",
                  ml: 0.5,
                }}
              />
            }
          />
        ))
      }
      renderInput={(params) => (
        <TextField {...params} label={label} placeholder="Choose or type colors..." />
      )}
    />
  );
};

export default ColorsSelect;
