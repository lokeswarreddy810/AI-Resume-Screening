import { StrictMode } from "react";

import { createRoot } from "react-dom/client";

import { BrowserRouter } from "react-router-dom";

import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";

import { ToastContainer } from "react-toastify";

import "react-toastify/dist/ReactToastify.css";

import "./index.css";

import App from "./App";

import theme from "./theme/theme";

import { AuthProvider } from "./contexts/AuthContext";

createRoot(

    document.getElementById("root")!

).render(

    <StrictMode>

        <ThemeProvider theme={theme}>

            <CssBaseline />

            <BrowserRouter>

                <AuthProvider>

                    <App />

                    <ToastContainer
                        position="top-right"
                        autoClose={3000}
                    />

                </AuthProvider>

            </BrowserRouter>

        </ThemeProvider>

    </StrictMode>

);