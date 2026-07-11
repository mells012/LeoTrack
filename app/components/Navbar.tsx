"use client";

import * as React from "react";
import Link from "next/link";
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Box,
  Button,
  useTheme,
} from "@mui/material";
import AutoStoriesIcon from "@mui/icons-material/AutoStories";
import Brightness4Icon from "@mui/icons-material/Brightness4";
import Brightness7Icon from "@mui/icons-material/Brightness7";
import { useColorMode } from "@/app/providers/ThemeProvider";

export default function Navbar() {
  const theme = useTheme();
  const { toggleColorMode } = useColorMode();

  return (
    <AppBar position="sticky" elevation={1} color="default">
      <Toolbar sx={{ gap: 1 }}>
        <Box
          component={Link}
          href="/"
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            textDecoration: "none",
            color: "inherit",
            flexGrow: 1,
          }}
        >
          <AutoStoriesIcon color="primary" />
          <Typography variant="h6" fontWeight={700} color="text.primary">
            LeoTrack
          </Typography>
        </Box>

        <Button component={Link} href="/libros" color="inherit">
          Mis Libros
        </Button>

        <IconButton
          onClick={toggleColorMode}
          color="inherit"
          aria-label="Cambiar tema"
        >
          {theme.palette.mode === "dark" ? (
            <Brightness7Icon />
          ) : (
            <Brightness4Icon />
          )}
        </IconButton>
      </Toolbar>
    </AppBar>
  );
}
