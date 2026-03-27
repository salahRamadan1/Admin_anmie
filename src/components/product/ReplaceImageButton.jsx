// src/components/product/ReplaceImageButton.jsx
import { Button } from "@mui/material";
import { useRef } from "react";

const ReplaceImageButton = ({ onSelectFile, disabled }) => {
  const ref = useRef(null);

  return (
    <>
      <input
        ref={ref}
        type="file"
        hidden
        accept="image/*"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) onSelectFile?.(file);
          e.target.value = "";
        }}
      />
      <Button size="small" variant="outlined" disabled={disabled} onClick={() => ref.current?.click()}>
        Replace
      </Button>
    </>
  );
};

export default ReplaceImageButton;
