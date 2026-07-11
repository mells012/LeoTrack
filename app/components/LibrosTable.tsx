"use client";

import * as React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  Paper,
  Checkbox,
  IconButton,
  Chip,
  Typography,
  Box,
  Tooltip,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { Libro } from "@/types/libro";

interface LibrosTableProps {
  libros: Libro[];
  onEditar: (libro: Libro) => void;
  onEliminar: (libro: Libro) => void;
  onToggleLeido: (id: string) => void;
}

export default function LibrosTable({
  libros,
  onEditar,
  onEliminar,
  onToggleLeido,
}: LibrosTableProps) {
  const [pagina, setPagina] = React.useState(0);
  const [filasPorPagina, setFilasPorPagina] = React.useState(5);

  React.useEffect(() => {
    setPagina(0);
  }, [libros.length]);

  const librosPagina = libros.slice(
    pagina * filasPorPagina,
    pagina * filasPorPagina + filasPorPagina
  );

  if (libros.length === 0) {
    return (
      <Paper variant="outlined" sx={{ p: 6, textAlign: "center" }}>
        <Typography variant="h6" color="text.secondary">
          No hay libros para mostrar.
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Agrega tu primer libro para comenzar tu seguimiento de lectura.
        </Typography>
      </Paper>
    );
  }

  return (
    <Paper variant="outlined">
      <TableContainer>
        <Table sx={{ minWidth: 650 }}>
          <TableHead>
            <TableRow>
              <TableCell padding="checkbox">Leído</TableCell>
              <TableCell>Título</TableCell>
              <TableCell>Autor</TableCell>
              <TableCell>Año</TableCell>
              <TableCell>Estado</TableCell>
              <TableCell align="right">Acciones</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {librosPagina.map((libro) => (
              <TableRow
                key={libro.id}
                hover
                sx={{
                  backgroundColor: libro.leido
                    ? "action.hover"
                    : "transparent",
                }}
              >
                <TableCell padding="checkbox">
                  <Checkbox
                    checked={libro.leido}
                    onChange={() => onToggleLeido(libro.id)}
                    inputProps={{
                      "aria-label": `Marcar ${libro.titulo} como leído`,
                    }}
                  />
                </TableCell>
                <TableCell>
                  <Typography
                    sx={{
                      textDecoration: libro.leido ? "line-through" : "none",
                      color: libro.leido ? "text.secondary" : "text.primary",
                      fontWeight: 600,
                    }}
                  >
                    {libro.titulo}
                  </Typography>
                  {libro.descripcion && (
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{
                        maxWidth: 320,
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {libro.descripcion}
                    </Typography>
                  )}
                </TableCell>
                <TableCell
                  sx={{
                    textDecoration: libro.leido ? "line-through" : "none",
                    color: libro.leido ? "text.secondary" : "text.primary",
                  }}
                >
                  {libro.autor}
                </TableCell>
                <TableCell>{libro.anio ?? "—"}</TableCell>
                <TableCell>
                  <Chip
                    label={libro.leido ? "Leído" : "Pendiente"}
                    color={libro.leido ? "success" : "warning"}
                    size="small"
                    variant={libro.leido ? "filled" : "outlined"}
                  />
                </TableCell>
                <TableCell align="right">
                  <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
                    <Tooltip title="Editar">
                      <IconButton onClick={() => onEditar(libro)} size="small">
                        <EditIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Eliminar">
                      <IconButton
                        onClick={() => onEliminar(libro)}
                        size="small"
                        color="error"
                      >
                        <DeleteIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  </Box>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <TablePagination
        component="div"
        count={libros.length}
        page={pagina}
        onPageChange={(_, nuevaPagina) => setPagina(nuevaPagina)}
        rowsPerPage={filasPorPagina}
        onRowsPerPageChange={(e) => {
          setFilasPorPagina(parseInt(e.target.value, 10));
          setPagina(0);
        }}
        rowsPerPageOptions={[5, 10, 25]}
        labelRowsPerPage="Filas por página"
        labelDisplayedRows={({ from, to, count }) =>
          `${from}–${to} de ${count}`
        }
      />
    </Paper>
  );
}
