import { Button } from "@mui/material";
import { useSearchParams } from "react-router-dom";

export default function ResetSessionValue() {
  // ==============================
  // URL Search Params
  // ==============================
  const [searchParams, setSearchParams] = useSearchParams();
  // ==============================
  // Reset Filters Handler
  // ==============================
  const handleReset = () => {
    setSearchParams({}); // إزالة كل الفلاتر
  };

  return (
    // ==============================
    // Reset Filters Button
    // ==============================
    <Button
      variant="outlined"
      color="secondary"
      onClick={handleReset}
    >
      Reset Filters
    </Button>
  );

}
