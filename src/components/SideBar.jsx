import {
  Drawer,
  Box,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
  Typography,
} from "@mui/material";
import DashboardIcon from "@mui/icons-material/Dashboard";
import CategoryIcon from "@mui/icons-material/Category";
import { useTheme } from "@mui/material/styles";
import { useLocation, useNavigate } from "react-router-dom";

export default function SideBar({ open, onClose }) {
  const theme = useTheme();
  const location = useLocation();
  const navigate = useNavigate();
  const isDark = theme.palette.mode === "dark";

  const menu = [
    { text: "Dashboard", icon: <DashboardIcon />, path: "/" },
    { text: "Categories", icon: <CategoryIcon />, path: "/categories" },
    { text: "Products", icon: <CategoryIcon />, path: "/products" },
  ];

  const go = (path) => {
    navigate(path);
    onClose?.();
  };

  return (
    <Drawer anchor="left" open={open} onClose={onClose}>
      <Box
        sx={{
          width: 280,
          height: "100%",
          bgcolor: theme.palette.background.paper,
          color: theme.palette.text.primary,
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Header */}
        <Box
          sx={{
            p: 2.5,
            borderBottom: `1px solid ${theme.palette.divider}`,
            background: isDark
              ? `linear-gradient(135deg, ${theme.palette.background.paper}, ${theme.palette.background.default})`
              : `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.primary.dark})`,
            color: isDark ? theme.palette.text.primary : theme.palette.primary.contrastText,
          }}
        >
          <Typography variant="h6" sx={{ fontWeight: 800, mb: 0.5 }}>
            Admin Panel
          </Typography>
          <Typography variant="body2" sx={{ opacity: isDark ? 0.8 : 0.9 }}>
            Control Center
          </Typography>
        </Box>

        <Divider />

        {/* Menu */}
        <List sx={{ p: 1 }}>
          {menu.map((item) => {
            const active = location.pathname === item.path;

            return (
              <ListItemButton
                key={item.text}
                onClick={() => go(item.path)}
                sx={{
                  borderRadius: 2,
                  mb: 0.6,

                  bgcolor: active ? theme.palette.primary.main : "transparent",
                  color: active ? theme.palette.primary.contrastText : theme.palette.text.primary,

                  "& .MuiListItemIcon-root": {
                    color: active ? theme.palette.primary.contrastText : theme.palette.text.secondary,
                    minWidth: 40,
                  },

                  "&:hover": {
                    bgcolor: active
                      ? theme.palette.primary.dark
                      : theme.palette.action.hover,
                  },
                }}
              >
                <ListItemIcon>{item.icon}</ListItemIcon>
                <ListItemText
                  primary={item.text}
                  primaryTypographyProps={{ fontWeight: active ? 800 : 600 }}
                />
              </ListItemButton>
            );
          })}
        </List>

        {/* Footer صغير */}
        <Box sx={{ mt: "auto", p: 2, borderTop: `1px solid ${theme.palette.divider}` }}>
          <Typography variant="body2" color="text.secondary">
            © 2026 Admin Panel
          </Typography>
        </Box>
      </Box>
    </Drawer>
  );
}
