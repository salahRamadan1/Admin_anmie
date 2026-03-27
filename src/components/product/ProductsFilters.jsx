import {
  Stack,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  ToggleButton,
  ToggleButtonGroup,
} from "@mui/material";

const ProductsFilters = ({ search, setSearch, sort, setSort, status, setStatus }) => {
  return (
    <Stack
      direction={{ xs: "column", md: "row" }}
      gap={2}
      mb={2}
      alignItems={{ xs: "stretch", md: "center" }}
    >
      <TextField
        fullWidth
        label="Search"
        placeholder="title / description..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <FormControl sx={{ minWidth: 180 }}>
        <InputLabel>Sort</InputLabel>
        <Select label="Sort" value={sort} onChange={(e) => setSort(e.target.value)}>
          <MenuItem value="-createdAt">Newest</MenuItem>
          <MenuItem value="createdAt">Oldest</MenuItem>
          <MenuItem value="price">Price: Low</MenuItem>
          <MenuItem value="-price">Price: High</MenuItem>
        </Select>
      </FormControl>

      <ToggleButtonGroup
        value={status}
        exclusive
        onChange={(_, v) => v && setStatus(v)}
        sx={{ height: 56 }}
      >
        <ToggleButton value="all">All</ToggleButton>
        <ToggleButton value="active">Active</ToggleButton>
        <ToggleButton value="hidden">Hidden</ToggleButton>
      </ToggleButtonGroup>
    </Stack>
  );
};

export default ProductsFilters;
