import { Select, MenuItem, FormControl, InputLabel } from "@mui/material";
import { useSearchParams } from "react-router-dom";

export default function GradeFilterGroup() {
    // ==============================
    // Grade Filter Dropdown
    // ==============================
    const [searchParams, setSearchParams] = useSearchParams(); // Hook to manage URL query parameters
    const grade = searchParams.get("grade") || "";              // Get current grade filter from URL

    // Handle selection change
    const handleChange = (e) => {
        setSearchParams((prev) => {
            prev.set("page", 1);                 // Reset pagination whenever grade changes
            if (e.target.value) {
                prev.set("grade", e.target.value); // Set selected grade in query params
            } else {
                prev.delete("grade");             // Remove grade filter if empty
            }
            return prev;
        });
    };

    return (
        <FormControl size="small" sx={{ minWidth: 120 }}>
            {/* Label for the dropdown */}
            <InputLabel>🎓 Grade</InputLabel>

            {/* Select Dropdown */}
            <Select
                name="grade"
                value={grade}       // Controlled value from URL params
                onChange={handleChange} // Update URL params on change
                label="🎓 Grade"
                sx={{
                    borderRadius: '8px', // Rounded corners
                    '& .MuiOutlinedInput-root': {
                        '&:hover fieldset': {
                            // Optional: add custom borderColor on hover
                            // borderColor: colors.primary,
                        },
                    },
                }}
            >
                {/* Dropdown options */}
                <MenuItem value="">All</MenuItem>
                <MenuItem value="1st">1st</MenuItem>
                <MenuItem value="2nd">2nd</MenuItem>
                <MenuItem value="3rd">3rd</MenuItem>
            </Select>
        </FormControl>
    );

}
