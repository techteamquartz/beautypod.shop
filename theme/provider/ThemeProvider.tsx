import React from "react";
import theme from "../theme";
import { CssBaseline } from "@mui/material";
import { ThemeProvider } from "@mui/material/styles";
import WhatsApp from "@/components/call-now/WhatsApp";

interface MuiThemeProviderProps {
  children: React.ReactNode;
}

const MuiThemeProvider = ({ children }: MuiThemeProviderProps) => {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <main style={{ position: "relative" }}>{children}</main>
      <WhatsApp />
    </ThemeProvider>
  );
};

export default MuiThemeProvider;
