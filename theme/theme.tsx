"use client";
import { Open_Sans, Poppins,Manrope } from "next/font/google";
import { createTheme } from "@mui/material/styles";
import { APP_COLORS } from "./colors/colors";
export const fonts = {
  poppins: "__Poppins_017dd3",
};

const manropeFont = Manrope({
  weight: ["200", "300", "400", "500", "600", "700", "800"],
  style: ["normal"],
  subsets: ["latin"],
  display: "swap",
});

const defaultTheme = createTheme({});
const theme = createTheme({
  palette: {
    primary: {
      main: APP_COLORS.primary,
    },
    secondary: {
      main: APP_COLORS.secondary,
    },
    text: {
      secondary: APP_COLORS.TEXT_SECONDARY,
    },
  },
  typography: {
    fontFamily: [manropeFont.style.fontFamily].join(","),
    h1: {},
    h2: {
      fontSize: 48,
      fontFamily: manropeFont.style.fontFamily,
      fontWeight: 700,
    },
    h3: {
      fontSize: 38,
      fontWeight: 600,
      fontFamily: manropeFont.style.fontFamily,
    },
    h4: {
      fontSize: 32,
      fontFamily: manropeFont.style.fontFamily,
    },
    h5: {
      fontSize: 26,
      fontFamily: manropeFont.style.fontFamily,
    },
    h6: {
      fontSize: 22,
      fontFamily: manropeFont.style.fontFamily,
    },
    subtitle1: {
      fontSize: 20,
      fontFamily: manropeFont.style.fontFamily,
    },
    subtitle2: {
      fontSize: 18,
      fontFamily: manropeFont.style.fontFamily,
    },
    body1: {
      fontSize: 16,
      fontFamily: manropeFont.style.fontFamily,
    },
    body2: {
      fontSize: 14,
      fontFamily: manropeFont.style.fontFamily,
    },
    caption: {
      fontSize: 12,
      display: "block",
    },
  },
  components: {
    MuiAppBar: {
      defaultProps: {
        elevation: 0,
        color: "primary",
      },
      styleOverrides: {
        colorInherit: {
          backgroundColor: defaultTheme.palette.common.white,
          borderBottom: `1px solid ${defaultTheme.palette.divider}`,
        },
      },
    },
    MuiListItemText: {
      styleOverrides: {
        primary: {
          fontWeight: 500,
          fontSize: 14,
        },
      },
    },
    MuiButton: {
      defaultProps: {
        size: "medium",
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          borderRadius: 100,
          textTransform: "none",
          fontFamily: manropeFont.style.fontFamily,
        },
        sizeLarge: {
          height: 52,
          fontSize: 16,
          fontFamily: manropeFont.style.fontFamily,
        },
        colorInherit: {
          backgroundColor: APP_COLORS.darkBlack,
          color: defaultTheme.palette.common.white,
          borderRadius:5,
          "&:hover": {
            backgroundColor:defaultTheme.palette.common.white,
            border:`1px solid ${APP_COLORS.darkBlack}`,
            color:APP_COLORS.darkBlack
          },
        },
      },
    },
    MuiTab: {
      styleOverrides: {
        root: {
          textTransform: "none",
          fontSize: 14,
          lineHeight: "14px",
          fontFamily: manropeFont.style.fontFamily,
          fontWeight: 600,
        },
      },
    },
  },
  breakpoints: {
    values: {
      xs: 0,
      sm: 600,
      md: 900,
      lg: 1200,
      xl: 1536,
    },
  },
});

export default theme;
