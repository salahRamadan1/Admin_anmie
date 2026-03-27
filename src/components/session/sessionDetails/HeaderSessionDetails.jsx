import { Class, Groups, LocationOn, School } from '@mui/icons-material';
import { Box, Chip, IconButton, Stack, Typography, useTheme } from '@mui/material';
import React from 'react'
import EditSession from '../BtnUpdateSessionValue/EditSession';

export default function HeaderSessionDetails({ sessionById }) {
    const theme = useTheme();
    const textColor = theme.palette.mode === "dark" ? "#fff" : "#fff";
    const chipStyle = {
        borderColor: "white",
        color: "white",
        fontWeight: "bold",
        "&:hover": {
            backgroundColor: "rgba(255,255,255,0.1)",
        },
    };
    const headerGradient = theme.palette.mode === "dark"
        ? "linear-gradient(135deg, #4b6cb7 0%, #182848 100%)"
        : "linear-gradient(135deg, #667eea 0%, #764ba2 100%)";
    return (
        <Box
            sx={{
                p: 3,
                borderRadius: 0,
                background: headerGradient,
                color: textColor,
                position: "relative", // عشان نقدر نحط أيقونة Update في الأعلى
                transition: "all 0.3s ease",
            }}
        >
            {/* chipStyle, headerGradient, textColor */}
            {/* أيقونة Update في أعلى يمين */}
            <EditSession chipStyle={chipStyle} headerGradient={headerGradient} textColor={textColor} sessionById={sessionById} />


            <Typography variant="subtitle1" sx={{ opacity: 0.9, mb: 3 }}>
                {sessionById.description || "No description available."}
            </Typography>

            <Stack direction="row" spacing={2} sx={{ flexWrap: "wrap" }}>
                {/* عدد الطلاب */}
                <Chip
                    icon={<School />}
                    label={`${sessionById.attendance?.length || 0} Students`}
                    variant="outlined"
                    sx={chipStyle}
                />

                {/* اسم الجروب */}
                {sessionById.groupId?.name && (
                    <Chip
                        icon={<Groups />}
                        label={sessionById.groupId.name}
                        variant="outlined"
                        sx={chipStyle}
                    />
                )}

                {/* مكان الجروب */}
                {sessionById.groupId?.place && (
                    <Chip
                        icon={<LocationOn />}
                        label={sessionById.groupId.place}
                        variant="outlined"
                        sx={chipStyle}
                    />
                )}

                {/* Grade */}
                {sessionById.groupId?.grade && (
                    <Chip
                        icon={<Class />}
                        label={sessionById.groupId.grade}
                        variant="outlined"
                        sx={chipStyle}
                    />
                )}
            </Stack>
        </Box>
    )
}
