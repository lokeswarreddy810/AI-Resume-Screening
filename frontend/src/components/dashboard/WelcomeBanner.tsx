import {
    Paper,
    Typography,
    Stack,
    Avatar
} from "@mui/material";

import WavingHandRoundedIcon from "@mui/icons-material/WavingHandRounded";

export default function WelcomeBanner() {

    return (

        <Paper
            elevation={0}
            sx={{
                mb: 4,
                p: 4,
                borderRadius: 4,
                background:
                    "linear-gradient(135deg,#1976D2,#42A5F5)",
                color: "#fff"
            }}
        >

            <Stack
                direction="row"
                spacing={2}
                alignItems="center"
            >

                <Avatar
                    sx={{
                        bgcolor: "#ffffff22",
                        width: 60,
                        height: 60
                    }}
                >

                    <WavingHandRoundedIcon />

                </Avatar>

                <div>

                    <Typography
                        variant="h5"
                        fontWeight={700}
                    >

                        Welcome Back Lokeswar

                    </Typography>

                    <Typography>

                        AI Resume Screening &
                        Interview Assistant

                    </Typography>

                </div>

            </Stack>

        </Paper>

    );

}