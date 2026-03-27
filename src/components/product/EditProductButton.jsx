// src/components/product/EditProductButton.jsx
import { Button } from "@mui/material";

const EditProductButton = ({ onClick }) => {
  return (
    <Button size="small" variant="outlined" onClick={onClick}>
      Edit
    </Button>
  );
};

export default EditProductButton;
