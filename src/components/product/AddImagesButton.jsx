// src/components/product/AddImagesButton.jsx
import { Button } from "@mui/material";
import { useRef } from "react";

const AddImagesButton = ({ onSelectFiles, disabled }) => {
  const ref = useRef(null);

  return (
    <>
      <input
        ref={ref}
        type="file"
        multiple
        hidden
        accept="image/*"
        onChange={(e) => {
          const files = Array.from(e.target.files || []);
          if (files.length) onSelectFiles?.(files);
          e.target.value = "";
        }}
      />
      <Button
        size="small"
        variant="contained"
        disabled={disabled}
        onClick={() => ref.current?.click()}
      >
        Add Images
      </Button>
    </>
  );
};

export default AddImagesButton;
