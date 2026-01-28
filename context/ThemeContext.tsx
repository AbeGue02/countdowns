import React, { createContext, useMemo } from "react";
import { useColorScheme } from "react-native";

export type ColorScheme = "light" | "dark";

export interface Theme {
  colorScheme: ColorScheme;
  colors: {
    background: string;
    text: string;
    textSecondary: string;
    border: string;
    card: string;
    cardBorder: string;
    primary: string;
    primaryLight: string;
  };
}

interface ThemeContextType {
  theme: Theme;
  colorScheme: ColorScheme | null;
}

export const ThemeContext = createContext<ThemeContextType>(
  {} as ThemeContextType,
);

const lightTheme: Theme = {
  colorScheme: "light",
  colors: {
    background: "#ffffff",
    text: "#000000",
    textSecondary: "#666666",
    border: "#e0e0e0",
    card: "#f5f5f5",
    cardBorder: "#d0d0d0",
    primary: "#007AFF",
    primaryLight: "#e3f2fd",
  },
};

const darkTheme: Theme = {
  colorScheme: "dark",
  colors: {
    background: "#1a1a1a",
    text: "#ffffff",
    textSecondary: "#a0a0a0",
    border: "#333333",
    card: "#2a2a2a",
    cardBorder: "#444444",
    primary: "#0a84ff",
    primaryLight: "#1e3a5f",
  },
};

interface ThemeProviderProps {
  children: React.ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const colorScheme = useColorScheme();

  const theme = useMemo(() => {
    return colorScheme === "dark" ? darkTheme : lightTheme;
  }, [colorScheme]);

  const value = useMemo(
    () => ({
      theme,
      colorScheme: (colorScheme as ColorScheme | null) || null,
    }),
    [colorScheme],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}
