import {
    Paper,
    Typography,
    Stack,
    Avatar,
    Divider,
    TextField,
    Button
} from "@mui/material";

import PersonRoundedIcon from "@mui/icons-material/PersonRounded";

import { UserProfile } from "../types/settings";

interface ProfileCardProps {

    profile: UserProfile;

}

export default function ProfileCard({

    profile

}: ProfileCardProps) {

    return (

        <Paper
            sx={{
                p: 4,
                borderRadius: 4
            }}
        >

            <Stack
                direction="row"
                spacing={3}
                alignItems="center"
                mb={3}
            >

                <Avatar
                    sx={{
                        width: 70,
                        height: 70,
                        bgcolor: "#1976D2"
                    }}
                >

                    <PersonRoundedIcon fontSize="large" />

                </Avatar>

                <Typography
                    variant="h5"
                    fontWeight={700}
                >

                    My Profile

                </Typography>

            </Stack>

            <Divider sx={{ mb: 3 }} />

            <Stack spacing={3}>

                <TextField

                    label="Full Name"

                    value={profile.full_name}

                    fullWidth

                    InputProps={{
                        readOnly: true
                    }}

                />

                <TextField

                    label="Email"

                    value={profile.email}

                    fullWidth

                    InputProps={{
                        readOnly: true
                    }}

                />

                <TextField

                    label="Role"

                    value={profile.role}

                    fullWidth

                    InputProps={{
                        readOnly: true
                    }}

                />

            </Stack>

        </Paper>

    );

}