"use client";

import { Paper, Stack, Box, Typography } from "@mui/material";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import LibraryBooksIcon from "@mui/icons-material/LibraryBooks";

interface EstadisticasProps {
  total: number;
  pendientes: number;
  completados: number;
}

export default function Estadisticas({
  total,
  pendientes,
  completados,
}: EstadisticasProps) {
  const items = [
    {
      etiqueta: "Total",
      valor: total,
      icono: <LibraryBooksIcon fontSize="large" color="action" />,
    },
    {
      etiqueta: "Pendientes",
      valor: pendientes,
      icono: <MenuBookIcon fontSize="large" color="warning" />,
    },
    {
      etiqueta: "Completados",
      valor: completados,
      icono: <CheckCircleIcon fontSize="large" color="success" />,
    },
  ];

  return (
    <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
      {items.map((item) => (
        <Paper
          key={item.etiqueta}
          variant="outlined"
          sx={{
            p: 2,
            flex: 1,
            display: "flex",
            alignItems: "center",
            gap: 2,
          }}
        >
          {item.icono}
          <Box>
            <Typography variant="h5" fontWeight={700}>
              {item.valor}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {item.etiqueta}
            </Typography>
          </Box>
        </Paper>
      ))}
    </Stack>
  );
}
