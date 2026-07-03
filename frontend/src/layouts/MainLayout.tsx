import {
    Box,
    Toolbar
} from "@mui/material";

import { Outlet } from "react-router-dom";

import Sidebar from "../components/layout/Sidebar";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

export default function MainLayout() {

    return (

        <Box
            sx={{
                display: "flex",
                width: "100%",
                minHeight: "100vh",
                bgcolor: "#F4F7FC",
                overflow: "hidden"
            }}
        >

            {/* Sidebar */}

            <Sidebar />

            {/* Right Side */}

            <Box
                sx={{
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    minWidth: 0,
                    width: "100%"
                }}
            >

                {/* Navbar */}

                <Navbar />

                {/* Navbar Spacer */}

                <Toolbar
                    sx={{
                        minHeight: "72px !important"
                    }}
                />

                {/* Main Content */}

                <Box
                    component="main"
                    sx={{

                        flex: 1,

                        width: "100%",

                        maxWidth: "100%",

                        px: 4,

                        py: 3,

                        overflowX: "hidden",

                        overflowY: "auto",

                        bgcolor: "#F4F7FC"

                    }}
                >

                    <Outlet />

                </Box>

                {/* Footer */}

                <Footer />

            </Box>

        </Box>

    );

}