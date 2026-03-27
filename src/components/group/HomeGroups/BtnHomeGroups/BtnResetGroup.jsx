import { Button } from "@mui/material";
import { useSearchParams } from "react-router-dom";

export default function BtnResetGroup() {
    // ==============================
    // React Router: URL Search Params
    // ==============================
    const [searchParams, setSearchParams] = useSearchParams();
    // searchParams: current URL query parameters (read-only)
    // setSearchParams: function to update query parameters in the URL

    // ==============================
    // Handler: Reset Filters
    // ==============================
    const handleReset = () => {
        setSearchParams({}); // Remove all query parameters from the URL
    };

    // ==============================
    // UI: Reset Button
    // ==============================
    return (
        <Button
            onClick={handleReset}       // Calls handleReset when clicked
            variant="outlined"          // MUI outlined button style
            color="secondary"           // Uses theme secondary color
        >
            Reset Filters              
        </Button>
    );

}
