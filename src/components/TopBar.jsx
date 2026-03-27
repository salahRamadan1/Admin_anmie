import { AppBar, Toolbar, IconButton, Typography, Box, Button } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import LogoutIcon from "@mui/icons-material/Logout";
import { useState } from "react";
import { useTheme } from "@mui/material/styles";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import SideBar from "./SideBar";
import ThemeToggle from "./ThemeToggle";
import { logout } from "../features/auth/authSlice";

export default function TopBar() {
  const [open, setOpen] = useState(false);
  const theme = useTheme();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login", { replace: true });
  };

  const isDark = theme.palette.mode === "dark";

  return (
    <>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          bgcolor: isDark ? theme.palette.background.paper : theme.palette.secondary.main,
          color: isDark ? theme.palette.text.primary : theme.palette.secondary.contrastText,
          borderBottom: `1px solid ${theme.palette.divider}`,
          backdropFilter: "blur(10px)",
        }}
      >
        <Toolbar>
          <IconButton
            edge="start"
            onClick={() => setOpen(true)}
            sx={{ mr: 2, color: "inherit" }}
          >
            <MenuIcon />
          </IconButton>

          <Typography variant="h6" sx={{ fontWeight: 700, flexGrow: 1 }}>
            Admin Dashboard
          </Typography>

          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <ThemeToggle />

            <Button
              onClick={handleLogout}
              startIcon={<LogoutIcon />}
              sx={{
                color: "inherit",
                borderRadius: 2,
                px: 1.5,
                "&:hover": { bgcolor: theme.palette.action.hover },
              }}
            >
              Logout
            </Button>
          </Box>
        </Toolbar>
      </AppBar>

      <SideBar open={open} onClose={() => setOpen(false)} />
    </>
  );
}
