import { Stack, TextField, Chip, FormControlLabel, Switch } from "@mui/material";

export default function CategoriesFilters({
  keyword,
  setKeyword,
  activeOnly,
  setActiveOnly,
  total,
}) {
  return (
    <Stack
      direction={{ xs: "column", sm: "row" }}
      spacing={2}
      sx={{ mb: 2 }}
      alignItems="center"
    >
      <TextField
        label="Search"
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
        size="small"
        fullWidth
      />

      <FormControlLabel
        control={<Switch checked={activeOnly} onChange={(e) => setActiveOnly(e.target.checked)} />}
        label="Active only"
      />

      <Chip label={`Total: ${total}`} />
    </Stack>
  );
}
