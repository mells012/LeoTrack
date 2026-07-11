"use client";

import Link from "next/link";
import { Box, Button, Container, Paper, Typography } from "@mui/material";
import AutoStoriesIcon from "@mui/icons-material/AutoStories";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import EditNoteIcon from "@mui/icons-material/EditNote";
import SaveIcon from "@mui/icons-material/Save";

const caracteristicas = [
  {
    icono: <AutoStoriesIcon color="primary" fontSize="large" />,
    titulo: "Registra tus libros",
    descripcion:
      "Agrega título, autor, año y una breve descripción de cada libro que quieras leer.",
  },
  {
    icono: <CheckCircleIcon color="primary" fontSize="large" />,
    titulo: "Marca tu progreso",
    descripcion:
      "Señala qué libros ya leíste y cuáles siguen pendientes, con contadores en tiempo real.",
  },
  {
    icono: <EditNoteIcon color="primary" fontSize="large" />,
    titulo: "Edita cuando quieras",
    descripcion:
      "Corrige o actualiza la información de cualquier libro con validaciones claras.",
  },
  {
    icono: <SaveIcon color="primary" fontSize="large" />,
    titulo: "Todo se guarda solo",
    descripcion:
      "Tu biblioteca se guarda automáticamente en tu navegador, sin necesidad de cuentas.",
  },
];

export default function HomePage() {
  return (
    <Container maxWidth="lg" sx={{ py: { xs: 6, md: 10 } }}>
      <Box sx={{ textAlign: "center", mb: 8 }}>
        <Typography
          variant="h2"
          fontWeight={800}
          gutterBottom
          sx={{ fontSize: { xs: "2.25rem", md: "3rem" } }}
        >
          Bienvenido a <Box component="span" color="primary.main">LeoTrack</Box>
        </Typography>
        <Typography
          variant="h6"
          color="text.secondary"
          sx={{ maxWidth: 640, mx: "auto", mb: 4, fontWeight: 400 }}
        >
          La forma más simple de llevar el control de tus lecturas: qué estás
          leyendo, qué te falta y qué ya terminaste.
        </Typography>
        <Button
          component={Link}
          href="/libros"
          variant="contained"
          size="large"
          startIcon={<AutoStoriesIcon />}
        >
          Ir a mis libros
        </Button>
      </Box>

      <Box
        sx={{
          display: "grid",
          gap: 3,
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, 1fr)",
            md: "repeat(4, 1fr)",
          },
        }}
      >
        {caracteristicas.map((item) => (
          <Paper
            key={item.titulo}
            elevation={0}
            variant="outlined"
            sx={{
              p: 3,
              height: "100%",
              textAlign: "center",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 1.5,
            }}
          >
            {item.icono}
            <Typography variant="subtitle1" fontWeight={700}>
              {item.titulo}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {item.descripcion}
            </Typography>
          </Paper>
        ))}
      </Box>
    </Container>
  );
}
