import {
    Box,
    Typography,
    Stack
} from "@mui/material";

export default function Footer() {

    return (

        <Box
            component="footer"
            sx={{
                mt: "auto",
                bgcolor: "#ffffff",
                borderTop: "1px solid #E5E7EB",
                px: 4,
                py: 2,
                boxShadow: "0 -2px 8px rgba(0,0,0,0.04)"
            }}
        >

            <Stack
                direction={{
                    xs: "column",
                    md: "row"
                }}
                justifyContent="space-between"
                alignItems="center"
                spacing={1}
            >

                <Typography
                    variant="body2"
                    color="text.secondary"
                >
                    © {new Date().getFullYear()} AI Resume Screening System.
                    All Rights Reserved.
                </Typography>

                <Typography
                    variant="body2"
                    color="text.secondary"
                >
                    Developed using React + FastAPI
                </Typography>

                <Typography
                    variant="body2"
                    color="text.secondary"
                >
                    Version 1.0.0
                </Typography>

            </Stack>

        </Box>

    );

}