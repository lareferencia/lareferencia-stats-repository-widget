import { extendTheme } from "@chakra-ui/react";

const fontStack =
  'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';

// Palette mirrored from the repository dashboard theme (web/src/app/theme.ts).
export const theme = extendTheme({
  fonts: {
    heading: fontStack,
    body: fontStack,
    mono: fontStack,
  },
  colors: {
    // Primary: #173c5c, dark #102d45, light #dcecf4. Replaces Chakra teal, the scheme the widget already uses.
    teal: {
      50: "#f2f7fa",
      100: "#dcecf4",
      200: "#bcd8e8",
      300: "#93bcd6",
      400: "#6296b8",
      500: "#173c5c",
      600: "#102d45",
      700: "#0d2538",
      800: "#0a1d2c",
      900: "#071521",
    },
    // Text #17212b / #5b6976, borders #e1e8ed / #e8edf0, surfaces #f3f6f8 / #f8fafb.
    gray: {
      50: "#f8fafb",
      100: "#f3f6f8",
      200: "#e8edf0",
      300: "#e1e8ed",
      400: "#c2ccd4",
      500: "#8a98a5",
      600: "#5b6976",
      700: "#414e5a",
      800: "#17212b",
      900: "#0e151b",
    },
    // Info #2f6f9f.
    blue: {
      50: "#eef5fa",
      100: "#d7e8f3",
      200: "#b3d2e8",
      300: "#86b6d8",
      400: "#5a94c0",
      500: "#2f6f9f",
      600: "#275c85",
      700: "#1f4a6a",
      800: "#183a54",
      900: "#102a3d",
    },
    // Secondary #d59a2a, dark #aa7416, light #faedcf.
    orange: {
      50: "#fdf6e7",
      100: "#faedcf",
      200: "#f3dc9f",
      300: "#ebc56d",
      400: "#e2ae45",
      500: "#d59a2a",
      600: "#aa7416",
      700: "#8a5e12",
      800: "#6b490e",
      900: "#4d350a",
    },
    // Success #207a64 keeps a third distinct accent inside the dashboard palette.
    purple: {
      50: "#eaf5f2",
      100: "#cfe9e1",
      200: "#a5d5c7",
      300: "#77bcaa",
      400: "#4ea08b",
      500: "#207a64",
      600: "#1b6653",
      700: "#165243",
      800: "#113f34",
      900: "#0c2c25",
    },
  },
  // Paper 14, buttons 9, chips 7.
  radii: {
    sm: "4px",
    base: "7px",
    md: "9px",
    lg: "14px",
    xl: "16px",
    "2xl": "20px",
  },
  shadows: {
    xs: "none",
    sm: "none",
  },
  components: {
    Button: {
      baseStyle: {
        fontWeight: 700,
        letterSpacing: 0,
        textTransform: "none",
        borderRadius: "9px",
      },
      variants: {
        outline: {
          bg: "white",
        },
      },
    },
    Card: {
      baseStyle: {
        container: {
          bg: "white",
          "--card-bg": "#ffffff",
          borderWidth: "1px",
          borderColor: "gray.300",
          borderRadius: "14px",
          boxShadow: "none",
        },
      },
    },
    Table: {
      baseStyle: {
        th: {
          color: "gray.600",
          fontWeight: 800,
          letterSpacing: "0.06em",
          textTransform: "uppercase",
          bg: "gray.50",
        },
        td: {
          color: "gray.800",
        },
      },
      // Chakra resolves baseStyle, then sizes, then variants; variant simple sets borderColor to colorScheme.100 (default gray.100).
      defaultProps: {
        colorScheme: "gray",
      },
      sizes: {
        sm: {
          th: { fontSize: "0.72rem", py: "2.5", px: "4" },
          td: { fontSize: "0.875rem", py: "3", px: "4" },
        },
        md: {
          th: { fontSize: "0.72rem", py: "2.5", px: "4" },
          td: { fontSize: "0.875rem", py: "3", px: "4" },
        },
        lg: {
          th: { fontSize: "0.72rem", py: "2.5", px: "4" },
          td: { fontSize: "0.875rem", py: "3", px: "4" },
        },
      },
    },
    Badge: {
      baseStyle: {
        fontWeight: 700,
        borderRadius: "7px",
        textTransform: "none",
      },
    },
  },
});
