// src/components/product/DeleteImageButton.jsx
import { Button } from "@mui/material";

const DeleteImageButton = ({ onClick, disabled }) => {
  return (
    <Button size="small" color="error" variant="outlined" onClick={onClick} disabled={disabled}>
      Delete
    </Button>
  );
};

export default DeleteImageButton;
