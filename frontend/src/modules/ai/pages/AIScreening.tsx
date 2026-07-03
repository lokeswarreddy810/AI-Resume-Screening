import {
    Box,
    Paper,
    Typography,
    Button,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    Stack,
    CircularProgress
} from "@mui/material";

import SmartToyRoundedIcon from "@mui/icons-material/SmartToyRounded";

import { useEffect, useState } from "react";

import { Candidate } from "../../candidate/types/candidate";
import { Job } from "../../job/types/job";

import { getCandidates } from "../../candidate/services/candidateService";
import { getJobs } from "../../job/services/jobService";

import { evaluateResume } from "../services/aiService";

import AppSnackbar from "../../../components/common/AppSnackbar";

export default function AIScreening() {

    const [candidates, setCandidates] =
        useState<Candidate[]>([]);

    const [jobs, setJobs] =
        useState<Job[]>([]);

    const [candidateId, setCandidateId] =
        useState<number | "">("");

    const [jobId, setJobId] =
        useState<number | "">("");

    const [loading, setLoading] =
        useState(false);

    const [snackbarOpen, setSnackbarOpen] =
        useState(false);

    const [snackbarMessage, setSnackbarMessage] =
        useState("");

    const [snackbarSeverity, setSnackbarSeverity] =
        useState<"success" | "error" | "warning" | "info">("success");

    useEffect(() => {

        loadData();

    }, []);

    async function loadData() {

        try {

            const candidateData =
                await getCandidates();

            const jobData =
                await getJobs();

            setCandidates(candidateData);

            setJobs(jobData);

        }

        catch (error) {

            console.error(error);

            setSnackbarSeverity("error");

            setSnackbarMessage(
                "Unable to load candidates or jobs."
            );

            setSnackbarOpen(true);

        }

    }

    async function handleEvaluate() {

        if (candidateId === "" || jobId === "") {

            setSnackbarSeverity("warning");

            setSnackbarMessage(
                "Please select candidate and job."
            );

            setSnackbarOpen(true);

            return;

        }

        try {

            setLoading(true);

            await evaluateResume({

                candidate_id: Number(candidateId),

                job_id: Number(jobId)

            });

            setSnackbarSeverity("success");

            setSnackbarMessage(
                "AI Evaluation started successfully."
            );

            setSnackbarOpen(true);

            setCandidateId("");

            setJobId("");

        }

        catch (error) {

            console.error(error);

            setSnackbarSeverity("error");

            setSnackbarMessage(
                "Unable to start AI evaluation."
            );

            setSnackbarOpen(true);

        }

        finally {

            setLoading(false);

        }

    }

    return (

        <Box>

            <Typography
                variant="h4"
                fontWeight={700}
                mb={4}
            >
                AI Resume Screening
            </Typography>

            <Paper
                sx={{
                    p: 4,
                    borderRadius: 3,
                    maxWidth: 700
                }}
            >

                <Stack spacing={3}>

                    <FormControl fullWidth>

                        <InputLabel>
                            Candidate
                        </InputLabel>

                        <Select
                            value={candidateId}
                            label="Candidate"
                            onChange={(e) =>
                                setCandidateId(
                                    e.target.value as number
                                )
                            }
                        >

                            {candidates.map(candidate => (

                                <MenuItem
                                    key={candidate.id}
                                    value={candidate.id}
                                >

                                    {candidate.full_name}

                                </MenuItem>

                            ))}

                        </Select>

                    </FormControl>

                    <FormControl fullWidth>

                        <InputLabel>
                            Job
                        </InputLabel>

                        <Select
                            value={jobId}
                            label="Job"
                            onChange={(e) =>
                                setJobId(
                                    e.target.value as number
                                )
                            }
                        >

                            {jobs.map(job => (

                                <MenuItem
                                    key={job.id}
                                    value={job.id}
                                >

                                    {job.title}

                                </MenuItem>

                            ))}

                        </Select>

                    </FormControl>

                    <Button
                        variant="contained"
                        size="large"
                        startIcon={
                            loading
                                ? (
                                    <CircularProgress
                                        size={20}
                                        color="inherit"
                                    />
                                )
                                : (
                                    <SmartToyRoundedIcon />
                                )
                        }
                        disabled={loading}
                        onClick={handleEvaluate}
                    >

                        {

                            loading

                                ? "Evaluating..."

                                : "Evaluate Resume"

                        }

                    </Button>

                </Stack>

            </Paper>

            <AppSnackbar

                open={snackbarOpen}

                message={snackbarMessage}

                severity={snackbarSeverity}

                onClose={() =>
                    setSnackbarOpen(false)
                }

            />

        </Box>

    );

}