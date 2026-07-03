import { createTheme } from "@mui/material/styles";

const theme = createTheme({

    palette: {

        mode: "light",

        primary: {
            main: "#2563EB"
        },

        secondary: {
            main: "#7C3AED"
        },

        background: {

            default: "#F8FAFC",

            paper: "#FFFFFF"

        },

        text: {

            primary: "#0F172A",

            secondary: "#64748B"

        }

    },

    typography: {

        fontFamily: [
            "Inter",
            "Segoe UI",
            "Roboto",
            "Helvetica",
            "Arial",
            "sans-serif"
        ].join(","),

        h3: {

            fontWeight: 700

        },

        h4: {

            fontWeight: 700

        },

        h5: {

            fontWeight: 700

        },

        h6: {

            fontWeight: 700

        },

        button: {

            textTransform: "none",

            fontWeight: 600

        }

    },

    shape: {

        borderRadius: 16

    },

    components: {

        MuiPaper: {

            styleOverrides: {

                root: {

                    borderRadius: 16,

                    boxShadow:
                        "0 6px 24px rgba(15,23,42,.06)"

                }

            }

        },

        MuiCard: {

            styleOverrides: {

                root: {

                    borderRadius: 16,

                    boxShadow:
                        "0 6px 24px rgba(15,23,42,.06)"

                }

            }

        },

        MuiButton: {

            styleOverrides: {

                root: {

                    borderRadius: 12,

                    height: 46,

                    fontWeight: 600

                }

            }

        },

        MuiOutlinedInput: {

            styleOverrides: {

                root: {

                    borderRadius: 12

                }

            }

        },

        MuiTableCell: {

            styleOverrides: {

                head: {

                    fontWeight: 700,

                    color: "#334155",

                    fontSize: 15

                }

            }

        }

    }

});

export default theme;