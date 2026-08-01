export const components = {
  MuiPaper: {
    styleOverrides: {
        root: {
            borderRadius: 12,
            backgroundImage: "none",
        },
    },
 },

  MuiButton: {
    defaultProps: {
        disableElevation: true,
    },

    styleOverrides: {
        root: {
            borderRadius: 10,
            textTransform: "none",
            fontWeight: 600,
        },
    },
 },
  MuiTextField: {
    defaultProps: {
        fullWidth: true,
        size: "small" as const,
        variant: "outlined" as const,
    },
 },
  MuiCard: {
    styleOverrides: {
        root: {
            borderRadius: 16,
            boxShadow: "none",
        },
    },
 },
MuiDialog: {
    styleOverrides: {
        paper: {
            borderRadius: 16,
        },
    },
 },
 MuiDrawer: {
    styleOverrides: {
        paper: {
            borderRight: "1px solid",
        },
    },
},
};