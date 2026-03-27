import { Select, MenuItem } from "@mui/material";
import { useSearchParams } from "react-router-dom";

export default function SortStudents() {
    // ==============================
    // URL Search Params
    // ==============================
    const [searchParams, setSearchParams] = useSearchParams(); // Hook to read & update query params in URL

    // Get current "sort" value from URL, default to "-createdAt" (newest first)
    const sort = searchParams.get("sort") || "-createdAt";

    // ==============================
    // Handle Sort Change
    // ==============================
    // Update "sort" query parameter and reset page to 1 whenever the sort changes
    const handleChange = (e) => {
        setSearchParams(prev => {
            prev.set("page", 1);       // Reset pagination
            prev.set("sort", e.target.value); // Set the selected sort option
            return prev;
        });
    };

    return (
        // ==============================
        // Sorting Select Dropdown
        // ==============================
        <Select
            size="small"         // Small size dropdown
            value={sort}         // Controlled value from URL
            onChange={handleChange} // Update URL params on change
        >
            {/* Sorting options */}
            <MenuItem value="-createdAt">Newest</MenuItem>  {/* Most recent first */}
            <MenuItem value="createdAt">Oldest</MenuItem>  {/* Oldest first */}
            <MenuItem value="totalCenterPrice">price ↑</MenuItem>  {/* Payment ascending */}
            <MenuItem value="-totalTeacherPrice">price ↓</MenuItem> {/* Payment descending */}
            <MenuItem value="totalCenterPrice">total Center Price ↑</MenuItem>  {/* Payment ascending */}
            <MenuItem value="-totalCenterPrice">total Center Price ↓</MenuItem> {/* Payment descending */}
            <MenuItem value="-centerPrice">center Price ↓</MenuItem> {/* Payment descending */}
            <MenuItem value="-centerPrice">center Price ↓</MenuItem> {/* Payment descending */}
            <MenuItem value="grade">Grade ↑</MenuItem>      {/* Grade ascending */}
            <MenuItem value="-grade">Grade ↓</MenuItem>     {/* Grade descending */}
        </Select>
    );

}
