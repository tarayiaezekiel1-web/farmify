import React from "react";
import { AppBar, Toolbar, Typography, IconButton, Avatar, Box } from "@mui/material";
import NotificationsIcon from "@mui/icons-material/Notifications";

const Topbar = () => {
  return (
    <AppBar position="sticky" sx={{ background: "#fff", color: "#333", boxShadow: 1 }}>
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        <Typography variant="h6">Dashboard Overview</Typography>
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <IconButton color="inherit">
            <NotificationsIcon />
          </IconButton>
          <Avatar alt="User" src="https://i.pravatar.cc/40" />
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Topbar;
