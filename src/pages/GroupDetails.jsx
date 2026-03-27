import React, { useEffect, useState } from 'react';
import {
    Box,
    Container,
    Button,

} from '@mui/material';
import {
    ArrowBack as ArrowBackIcon,
} from '@mui/icons-material';
import { useTheme } from '@mui/material/styles';
import { NavLink, useParams } from 'react-router-dom';

import { useDispatch } from 'react-redux';
import { getGroupById } from '../features/groups/groupAction';

export default function GroupDetails() {
    const { id } = useParams();
    const dispatch = useDispatch();

    // Fetch Group Data When Dialog Opens
    // ==============================
    useEffect(() => {
        dispatch(getGroupById(id));
    }, [id, dispatch]);

    return (
        <Container maxWidth="lg" sx={{ py: 4 }}>
            {/* ---------------- Back Button ---------------- */}
            {/* Navigates back to the Groups list page */}
            <Box sx={{ mb: 3 }}>
                <NavLink to="/Group" style={{ textDecoration: "none" }}>
                    <Button
                        startIcon={<ArrowBackIcon />}
                        variant="text"
                        sx={(theme) => ({
                            color:
                                theme.palette.mode === "dark"
                                    ? theme.palette.grey[300]
                                    : theme.palette.grey[800],
                            '&:hover': {
                                bgcolor:
                                    theme.palette.mode === "dark"
                                        ? 'rgba(255,255,255,0.08)'
                                        : 'rgba(0,0,0,0.05)',
                            },
                        })}
                    >
                        Back to Groups
                    </Button>
                </NavLink>
            </Box>


        </Container>
    );
}
