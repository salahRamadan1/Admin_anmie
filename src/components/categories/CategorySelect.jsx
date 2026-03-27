import { Autocomplete, CircularProgress, TextField } from "@mui/material";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchCategories } from "../../features/categories/categoriesAction";
 
const CategorySelect = ({ value, onChange, label = "Category" }) => {
  const dispatch = useDispatch();

  const { items, loading } = useSelector((s) => s.categories);

  useEffect(() => {
    if (!items.length) {
      dispatch(fetchCategories());
    }
  }, [dispatch, items.length]);

  return (
    <Autocomplete
      options={items}
      loading={loading}
      getOptionLabel={(option) => option.name || ""}
      value={items.find((c) => c._id === value) || null}
      onChange={(_, newValue) => onChange(newValue?._id || "")}
      isOptionEqualToValue={(option, val) => option._id === val._id}
      renderInput={(params) => (
        <TextField
          {...params}
          label={label}
          placeholder="Select category"
          InputProps={{
            ...params.InputProps,
            endAdornment: (
              <>
                {loading ? <CircularProgress size={18} /> : null}
                {params.InputProps.endAdornment}
              </>
            ),
          }}
        />
      )}
    />
  );
};

export default CategorySelect;
