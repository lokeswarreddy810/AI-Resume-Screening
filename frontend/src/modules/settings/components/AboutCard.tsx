import {
    Paper,
    Typography,
    Stack,
    Divider,
    Chip
} from "@mui/material";

import InfoRoundedIcon from "@mui/icons-material/InfoRounded";

export default function AboutCard() {

    return (

        <Paper
            sx={{
                p: 4,
                borderRadius: 4
            }}
        >

            <Stack
                direction="row"
                spacing={2}
                alignItems="center"
                mb={3}
            >

                <InfoRoundedIcon color="primary" />

                <Typography
                    variant="h5"
                    fontWeight={700}
                >
                    About Application
                </Typography>

            </Stack>

            <Divider sx={{ mb: 3 }} />

            <Stack spacing={2}>

                <Typography>
                    <b>Application</b>
                </Typography>

                <Chip
                    label="AI Resume Screening System"
                    color="primary"
                    sx={{ width: "fit-content" }}
                />

                <Typography>
                    <b>Version</b>
                </Typography>

                <Chip
                    label="Version 1.0.0"
                    color="success"
                    sx={{ width: "fit-content" }}
                />

                <Typography>
                    <b>Frontend</b>
                </Typography>

                <Chip
                    label="React + TypeScript + Material UI"
                    sx={{ width: "fit-content" }}
                />

                <Typography>
                    <b>Backend</b>
                </Typography>

                <Chip
                    label="FastAPI"
                    sx={{ width: "fit-content" }}
                />

                <Typography>
                    <b>Database</b>
                </Typography>

                <Chip
                    label="MySQL"
                    color="warning"
                    sx={{ width: "fit-content" }}
                />

                <Typography>
                    <b>ORM</b>
                </Typography>

                <Chip
                    label="SQLAlchemy"
                    sx={{ width: "fit-content" }}
                />

                <Typography>
                    <b>Authentication</b>
                </Typography>

                <Chip
                    label="JWT Authentication"
                    color="secondary"
                    sx={{ width: "fit-content" }}
                />

                <Typography>
                    <b>AI Model</b>
                </Typography>

                <Chip
                    label="Google Gemini AI"
                    color="info"
                    sx={{ width: "fit-content" }}
                />

                <Typography>
                    <b>Resume Formats</b>
                </Typography>

                <Chip
                    label="PDF, DOCX"
                    sx={{ width: "fit-content" }}
                />

            </Stack>

        </Paper>

    );

}