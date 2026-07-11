"use client";

import * as React from "react";
import {
  createTheme,
  ThemeProvider as MuiThemeProvider,
  CssBaseline,
} from "@mui/material";

type ModoColor = "light" | "dark";

interface ColorModeContextValue {
  modo: ModoColor;
  toggleColorMode: () => void;
}

const ColorModeContext = React.createContext<ColorModeContextValue>({
  modo: "light",
  toggleColorMode: () => {},
});

export const useColorMode = () => React.useContext(ColorModeContext);

const STORAGE_KEY = "leotrack-theme-mode";

export default function ThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [modo, setModo] = React.useState<ModoColor>("light");

  React.useEffect(() => {
    const guardado = window.localStorage.getItem(STORAGE_KEY) as ModoColor | null;
    if (guardado === "light" || guardado === "dark") {
      setModo(guardado);
    } else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
      setModo("dark");
    }
  }, []);

  const colorMode = React.useMemo<ColorModeContextValue>(
    () => ({
      modo,
      toggleColorMode: () => {
        setModo((prev) => {
          const siguiente = prev === "light" ? "dark" : "light";
          window.localStorage.setItem(STORAGE_KEY, siguiente);
          return siguiente;
        });
      },
    }),
    [modo]
  );

  const theme = React.useMemo(
    () =>
      createTheme({
        palette: {
          mode: modo,
          primary: {
            main: "#2E7D32",
          },
          secondary: {
            main: "#F9A825",
          },
        },
        shape: {
          borderRadius: 10,
        },
        typography: {
          fontFamily: [
            "var(--font-geist-sans)",
            "Roboto",
            "Helvetica",
            "Arial",
            "sans-serif",
          ].join(","),
        },
      }),
    [modo]
  );

  return (
    <ColorModeContext.Provider value={colorMode}>
      <MuiThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </MuiThemeProvider>
    </ColorModeContext.Provider>
  );
}
