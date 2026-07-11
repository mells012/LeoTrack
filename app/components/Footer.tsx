"use client";

import { Box, Container, Typography } from "@mui/material";

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        py: 3,
        mt: "auto",
        borderTop: 1,
        borderColor: "divider",
      }}
    >
      <Container maxWidth="lg">
        <Typography variant="body2" color="text.secondary" align="center">
          LeoTrack &copy; {new Date().getFullYear()} — Tu seguimiento de
          lectura personal.
        </Typography>
      </Container>
    </Box>
  );
}
