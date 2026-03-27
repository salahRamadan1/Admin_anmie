import { Select, MenuItem } from "@mui/material";
import { useSearchParams } from "react-router-dom";

export default function SortGroup() {
    // ==============================
    // Sort Dropdown Component
    // ==============================

    // URL search params for sorting
    const [searchParams, setSearchParams] = useSearchParams();

    // Get current sort value from URL query params or default to newest
    const sort = searchParams.get("sort") || "-createdAt";

    // Handle dropdown change
    const handleChange = (e) => {
        setSearchParams(prev => {
            prev.set("page", 1);          // Reset pagination whenever sort changes
            prev.set("sort", e.target.value); // Update sort value in URL params
            return prev;
        });
    };

    return (
        // MUI Select Dropdown for sorting
        <Select
            size="small"       // Small size for compact UI
            value={sort}       // Controlled value from URL
            onChange={handleChange} // Trigger handleChange on selection
        >
            {/* Sorting options */}
            <MenuItem value="-createdAt">Newest</MenuItem>   {/* Sort by newest first */}
            <MenuItem value="createdAt">Oldest</MenuItem>   {/* Sort by oldest first */}
            <MenuItem value="grade">Grade ↑</MenuItem>      {/* Sort by grade ascending */}
            <MenuItem value="-grade">Grade ↓</MenuItem>     {/* Sort by grade descending */}
        </Select>
    );

}
