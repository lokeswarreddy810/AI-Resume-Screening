import {
    Avatar,
    Box,
    Button,
    Chip,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    Divider,
    Stack,
    Typography
} from "@mui/material";

import { Candidate } from "../types/candidate";

interface CandidateDetailsProps {

    open: boolean;

    onClose: () => void;

    candidate: Candidate | null;

}

export default function CandidateDetails({

    open,

    onClose,

    candidate

}: CandidateDetailsProps) {

    if (!candidate) return null;

    return (

        <Dialog
            open={open}
            onClose={onClose}
            maxWidth="md"
            fullWidth
        >

            <DialogTitle>

                Candidate Details

            </DialogTitle>

            <Divider />

            <DialogContent>

                <Stack
                    direction="row"
                    spacing={3}
                    alignItems="center"
                    mb={4}
                >

                    <Avatar
                        sx={{
                            width: 90,
                            height: 90,
                            bgcolor: "#1976D2",
                            fontSize: 34
                        }}
                    >
                        {candidate.full_name.charAt(0)}
                    </Avatar>

                    <Box>

                        <Typography
                            variant="h5"
                            fontWeight={700}
                        >
                            {candidate.full_name}
                        </Typography>

                        <Typography color="text.secondary">
                            {candidate.email}
                        </Typography>

                    </Box>

                </Stack>

                <Divider sx={{ mb: 3 }} />

                <Stack spacing={2}>

                    <Stack
                        direction="row"
                        justifyContent="space-between"
                    >

                        <Typography fontWeight={600}>
                            Phone
                        </Typography>

                        <Typography>
                            {candidate.phone || "-"}
                        </Typography>

                    </Stack>

                    <Stack
                        direction="row"
                        justifyContent="space-between"
                    >

                        <Typography fontWeight={600}>
                            Experience
                        </Typography>

                        <Typography>
                            {candidate.total_experience} Years
                        </Typography>

                    </Stack>

                    <Stack
                        direction="row"
                        justifyContent="space-between"
                    >

                        <Typography fontWeight={600}>
                            Education
                        </Typography>

                        <Typography>
                            {candidate.education || "-"}
                        </Typography>

                    </Stack>

                    <Box>

                        <Typography
                            fontWeight={600}
                            mb={1}
                        >
                            Skills
                        </Typography>

                        <Stack
                            direction="row"
                            spacing={1}
                            flexWrap="wrap"
                        >

                            {(candidate.skills ?? "")
                                .split(",")
                                .map((skill) => (

                                    <Chip
                                        key={skill}
                                        label={skill.trim()}
                                    />

                                ))}

                        </Stack>

                    </Box>

                </Stack>

            </DialogContent>

            <DialogActions>

                <Button onClick={onClose}>
                    Close
                </Button>

            </DialogActions>

        </Dialog>

    );

}