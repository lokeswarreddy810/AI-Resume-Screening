import {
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

import { Job } from "../types/job";

interface JobDetailsProps {

    open: boolean;

    onClose: () => void;

    job: Job | null;

}

export default function JobDetails({

    open,

    onClose,

    job

}: JobDetailsProps) {

    if (!job) return null;

    return (

        <Dialog
            open={open}
            onClose={onClose}
            fullWidth
            maxWidth="md"
        >

            <DialogTitle>

                Job Details

            </DialogTitle>

            <Divider />

            <DialogContent>

                <Typography
                    variant="h5"
                    fontWeight={700}
                    mb={3}
                >
                    {job.title}
                </Typography>

                <Stack spacing={2}>

                    <Stack
                        direction="row"
                        justifyContent="space-between"
                    >

                        <Typography fontWeight={600}>
                            Experience
                        </Typography>

                        <Typography>
                            {job.experience_required} Years
                        </Typography>

                    </Stack>

                    <Stack
                        direction="row"
                        justifyContent="space-between"
                    >

                        <Typography fontWeight={600}>
                            Location
                        </Typography>

                        <Typography>
                            {job.location}
                        </Typography>

                    </Stack>

                    <Stack
                        direction="row"
                        justifyContent="space-between"
                    >

                        <Typography fontWeight={600}>
                            Employment Type
                        </Typography>

                        <Chip
                            label={job.employment_type}
                            color="success"
                            size="small"
                        />

                    </Stack>

                    <Box>

                        <Typography
                            fontWeight={600}
                            mb={1}
                        >
                            Required Skills
                        </Typography>

                        <Stack
                            direction="row"
                            spacing={1}
                            flexWrap="wrap"
                            useFlexGap
                        >

                            {job.required_skills
                                .split(",")
                                .map((skill) => (

                                    <Chip
                                        key={skill}
                                        label={skill.trim()}
                                        color="primary"
                                        variant="outlined"
                                    />

                                ))}

                        </Stack>

                    </Box>

                    <Box>

                        <Typography
                            fontWeight={600}
                            mb={1}
                        >
                            Description
                        </Typography>

                        <Typography
                            color="text.secondary"
                        >
                            {job.description}
                        </Typography>

                    </Box>

                </Stack>

            </DialogContent>

            <DialogActions>

                <Button
                    onClick={onClose}
                >
                    Close
                </Button>

            </DialogActions>

        </Dialog>

    );

}