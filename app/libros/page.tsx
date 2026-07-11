"use client";

import * as React from "react";
import {
  Container,
  Box,
  Typography,
  Button,
  TextField,
  InputAdornment,
  Stack,
  Snackbar,
  Alert,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import SearchIcon from "@mui/icons-material/Search";
import DeleteForeverIcon from "@mui/icons-material/DeleteForever";
import { useLibros } from "@/app/hooks/useLibros";
import { Libro } from "@/types/libro";
import Estadisticas from "@/app/components/Estadisticas";
import LibrosTable from "@/app/components/LibrosTable";
import LibroForm from "@/app/components/LibroForm";
import ConfirmDialog from "@/app/components/ConfirmDialog";

export default function LibrosPage() {
  const {
    libros,
    cargado,
    agregarLibro,
    editarLibro,
    eliminarLibro,
    toggleLeido,
    borrarTodo,
  } = useLibros();

  const [busqueda, setBusqueda] = React.useState("");
  const [formAbierto, setFormAbierto] = React.useState(false);
  const [libroEditando, setLibroEditando] = React.useState<Libro | null>(null);
  const [libroAEliminar, setLibroAEliminar] = React.useState<Libro | null>(
    null
  );
  const [confirmarBorrarTodo, setConfirmarBorrarTodo] = React.useState(false);
  const [aviso, setAviso] = React.useState<string | null>(null);

  const librosFiltrados = React.useMemo(() => {
    const termino = busqueda.trim().toLowerCase();
    if (!termino) return libros;
    return libros.filter(
      (libro) =>
        libro.titulo.toLowerCase().includes(termino) ||
        libro.autor.toLowerCase().includes(termino)
    );
  }, [libros, busqueda]);

  const pendientes = libros.filter((l) => !l.leido).length;
  const completados = libros.filter((l) => l.leido).length;

  const abrirCrear = () => {
    setLibroEditando(null);
    setFormAbierto(true);
  };

  const abrirEditar = (libro: Libro) => {
    setLibroEditando(libro);
    setFormAbierto(true);
  };

  const cerrarForm = () => {
    setFormAbierto(false);
    setLibroEditando(null);
  };

  const guardarLibro = (
    datos: Omit<Libro, "id" | "leido" | "fechaCreacion">
  ) => {
    if (libroEditando) {
      editarLibro(libroEditando.id, datos);
      setAviso("Libro actualizado correctamente.");
    } else {
      agregarLibro(datos);
      setAviso("Libro agregado correctamente.");
    }
    cerrarForm();
  };

  const confirmarEliminar = () => {
    if (libroAEliminar) {
      eliminarLibro(libroAEliminar.id);
      setAviso("Libro eliminado.");
      setLibroAEliminar(null);
    }
  };

  const confirmarBorrado = () => {
    borrarTodo();
    setConfirmarBorrarTodo(false);
    setAviso("Se eliminaron todos los libros.");
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Stack
        direction={{ xs: "column", sm: "row" }}
        justifyContent="space-between"
        alignItems={{ xs: "flex-start", sm: "center" }}
        spacing={2}
        sx={{ mb: 3 }}
      >
        <Box>
          <Typography variant="h4" fontWeight={700}>
            Mis Libros
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {pendientes} pendientes · {completados} completados
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={abrirCrear}
        >
          Agregar Libro
        </Button>
      </Stack>

      <Box sx={{ mb: 3 }}>
        <Estadisticas
          total={libros.length}
          pendientes={pendientes}
          completados={completados}
        />
      </Box>

      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={2}
        alignItems={{ xs: "stretch", sm: "center" }}
        justifyContent="space-between"
        sx={{ mb: 2 }}
      >
        <TextField
          placeholder="Buscar por título o autor..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          size="small"
          sx={{ flexGrow: 1, maxWidth: { sm: 400 } }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon fontSize="small" />
              </InputAdornment>
            ),
          }}
        />
        {libros.length > 0 && (
          <Button
            color="error"
            variant="text"
            startIcon={<DeleteForeverIcon />}
            onClick={() => setConfirmarBorrarTodo(true)}
          >
            Borrar todo
          </Button>
        )}
      </Stack>

      {cargado && (
        <LibrosTable
          libros={librosFiltrados}
          onEditar={abrirEditar}
          onEliminar={setLibroAEliminar}
          onToggleLeido={toggleLeido}
        />
      )}

      <LibroForm
        abierto={formAbierto}
        libroEditando={libroEditando}
        onCerrar={cerrarForm}
        onGuardar={guardarLibro}
      />

      <ConfirmDialog
        abierto={!!libroAEliminar}
        titulo="Eliminar libro"
        mensaje={`¿Seguro que deseas eliminar "${libroAEliminar?.titulo}"? Esta acción no se puede deshacer.`}
        onConfirmar={confirmarEliminar}
        onCancelar={() => setLibroAEliminar(null)}
      />

      <ConfirmDialog
        abierto={confirmarBorrarTodo}
        titulo="Borrar todos los libros"
        mensaje="Esta acción eliminará permanentemente todos tus libros guardados. ¿Deseas continuar?"
        textoConfirmar="Borrar todo"
        onConfirmar={confirmarBorrado}
        onCancelar={() => setConfirmarBorrarTodo(false)}
      />

      <Snackbar
        open={!!aviso}
        autoHideDuration={3000}
        onClose={() => setAviso(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert severity="success" onClose={() => setAviso(null)}>
          {aviso}
        </Alert>
      </Snackbar>
    </Container>
  );
}
