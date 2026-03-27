import { Box, Toolbar, Container } from "@mui/material";
import { Outlet } from "react-router-dom";
import TopBar from "../components/TopBar";

export default function MainLayout() {
  return (
    <Box sx={{ minHeight: "100vh" }}>
      <TopBar />

      {/* Spacer عشان المحتوى مايدخلش تحت الـ AppBar */}
      <Toolbar />

      <Container maxWidth="lg" sx={{ py: 3 }}>
        <Outlet />
      </Container>
    </Box>
  );
}
