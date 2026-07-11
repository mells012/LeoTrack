"use client";

import * as React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Stack,
} from "@mui/material";
import { Libro, LibroFormData, LibroFormErrors } from "@/types/libro";

interface LibroFormProps {
  abierto: boolean;
  libroEditando: Libro | null;
  onCerrar: () => void;
  onGuardar: (datos: Omit<Libro, "id" | "leido" | "fechaCreacion">) => void;
}

const datosVacios: LibroFormData = {
  titulo: "",
  autor: "",
  anio: "",
  descripcion: "",
};

function validarCampos(datos: LibroFormData): LibroFormErrors {
  const errores: LibroFormErrors = {};

  if (!datos.titulo.trim()) {
    errores.titulo = "El título es obligatorio.";
  }

  if (!datos.autor.trim()) {
    errores.autor = "El autor es obligatorio.";
  }

  if (datos.anio.trim()) {
    const anioNum = Number(datos.anio);
    const anioActual = new Date().getFullYear();
    if (!Number.isInteger(anioNum) || anioNum < 0 || anioNum > anioActual + 1) {
      errores.anio = `Ingresa un año válido (0 - ${anioActual + 1}).`;
    }
  }

  return errores;
}

export default function LibroForm({
  abierto,
  libroEditando,
  onCerrar,
  onGuardar,
}: LibroFormProps) {
  const [datos, setDatos] = React.useState<LibroFormData>(datosVacios);
  const [errores, setErrores] = React.useState<LibroFormErrors>({});
  const [tocado, setTocado] = React.useState<Record<string, boolean>>({});

  React.useEffect(() => {
    if (abierto) {
      if (libroEditando) {
        setDatos({
          titulo: libroEditando.titulo,
          autor: libroEditando.autor,
          anio: libroEditando.anio?.toString() ?? "",
          descripcion: libroEditando.descripcion ?? "",
        });
      } else {
        setDatos(datosVacios);
      }
      setErrores({});
      setTocado({});
    }
  }, [abierto, libroEditando]);

  const manejarCambio =
    (campo: keyof LibroFormData) =>
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const nuevosDatos = { ...datos, [campo]: e.target.value };
      setDatos(nuevosDatos);
      if (tocado[campo]) {
        setErrores(validarCampos(nuevosDatos));
      }
    };

  const manejarBlur = (campo: keyof LibroFormData) => () => {
    setTocado((prev) => ({ ...prev, [campo]: true }));
    setErrores(validarCampos(datos));
  };

  const manejarGuardar = () => {
    const erroresActuales = validarCampos(datos);
    setErrores(erroresActuales);
    setTocado({ titulo: true, autor: true, anio: true });

    if (Object.keys(erroresActuales).length > 0) {
      return;
    }

    onGuardar({
      titulo: datos.titulo.trim(),
      autor: datos.autor.trim(),
      anio: datos.anio.trim() ? Number(datos.anio) : undefined,
      descripcion: datos.descripcion.trim() || undefined,
    });
  };

  return (
    <Dialog open={abierto} onClose={onCerrar} fullWidth maxWidth="sm">
      <DialogTitle>
        {libroEditando ? "Editar libro" : "Agregar libro"}
      </DialogTitle>
      <DialogContent>
        <Stack spacing={2} sx={{ mt: 1 }}>
          <TextField
            label="Título"
            value={datos.titulo}
            onChange={manejarCambio("titulo")}
            onBlur={manejarBlur("titulo")}
            error={!!errores.titulo}
            helperText={errores.titulo || " "}
            required
            fullWidth
            autoFocus
          />
          <TextField
            label="Autor"
            value={datos.autor}
            onChange={manejarCambio("autor")}
            onBlur={manejarBlur("autor")}
            error={!!errores.autor}
            helperText={errores.autor || " "}
            required
            fullWidth
          />
          <TextField
            label="Año de publicación"
            type="number"
            value={datos.anio}
            onChange={manejarCambio("anio")}
            onBlur={manejarBlur("anio")}
            error={!!errores.anio}
            helperText={errores.anio || "Opcional"}
            fullWidth
          />
          <TextField
            label="Descripción"
            value={datos.descripcion}
            onChange={manejarCambio("descripcion")}
            helperText="Opcional"
            fullWidth
            multiline
            minRows={3}
          />
        </Stack>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button onClick={onCerrar} color="inherit">
          Cancelar
        </Button>
        <Button onClick={manejarGuardar} variant="contained">
          Guardar
        </Button>
      </DialogActions>
    </Dialog>
  );
}
