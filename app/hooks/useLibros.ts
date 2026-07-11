"use client";

import { useCallback, useEffect, useState } from "react";
import { Libro } from "@/types/libro";

const STORAGE_KEY = "leotrack-libros";

function generarId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

function cargarLibros(): Libro[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Libro[];
    return parsed.map((libro) => ({
      ...libro,
      fechaCreacion: new Date(libro.fechaCreacion),
    }));
  } catch {
    return [];
  }
}

export function useLibros() {
  const [libros, setLibros] = useState<Libro[]>([]);
  const [cargado, setCargado] = useState(false);

  useEffect(() => {
    setLibros(cargarLibros());
    setCargado(true);
  }, []);

  useEffect(() => {
    if (!cargado) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(libros));
  }, [libros, cargado]);

  const agregarLibro = useCallback(
    (datos: Omit<Libro, "id" | "leido" | "fechaCreacion">) => {
      const nuevoLibro: Libro = {
        ...datos,
        id: generarId(),
        leido: false,
        fechaCreacion: new Date(),
      };
      setLibros((prev) => [nuevoLibro, ...prev]);
    },
    []
  );

  const editarLibro = useCallback(
    (id: string, datos: Omit<Libro, "id" | "leido" | "fechaCreacion">) => {
      setLibros((prev) =>
        prev.map((libro) =>
          libro.id === id ? { ...libro, ...datos } : libro
        )
      );
    },
    []
  );

  const eliminarLibro = useCallback((id: string) => {
    setLibros((prev) => prev.filter((libro) => libro.id !== id));
  }, []);

  const toggleLeido = useCallback((id: string) => {
    setLibros((prev) =>
      prev.map((libro) =>
        libro.id === id ? { ...libro, leido: !libro.leido } : libro
      )
    );
  }, []);

  const borrarTodo = useCallback(() => {
    setLibros([]);
  }, []);

  return {
    libros,
    cargado,
    agregarLibro,
    editarLibro,
    eliminarLibro,
    toggleLeido,
    borrarTodo,
  };
}
