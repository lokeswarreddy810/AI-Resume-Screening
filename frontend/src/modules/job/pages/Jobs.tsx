import {
    Box,
    Stack,
    Typography,
    Button,
    TextField,
    InputAdornment,
    Grid
} from "@mui/material";

import WorkRoundedIcon from "@mui/icons-material/WorkRounded";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import AssignmentRoundedIcon from "@mui/icons-material/AssignmentRounded";
import LocationOnRoundedIcon from "@mui/icons-material/LocationOnRounded";

import { useEffect, useState } from "react";

import JobList from "../components/JobList";
import JobForm from "../components/JobForm";
import JobDetails from "../components/JobDetails";

import StatCard from "../../../components/dashboard/StatCard";

import { Job } from "../types/job";

import {
    getJobs,
    deleteJob
} from "../services/jobService";

export default function Jobs() {

    const [jobs, setJobs] = useState<Job[]>([]);
    const [loading, setLoading] = useState(false);
    const [search, setSearch] = useState("");

    const [selectedJob, setSelectedJob] =
        useState<Job | null>(null);

    const [openForm, setOpenForm] = useState(false);
    const [openDetails, setOpenDetails] = useState(false);

    useEffect(() => {

        loadJobs();

    }, []);

    async function loadJobs() {

        try {

            setLoading(true);

            const data = await getJobs();

            setJobs(data);

        }

        catch (error) {

            console.error(error);

        }

        finally {

            setLoading(false);

        }

    }

    async function handleDelete(job: Job) {

        if (!window.confirm(`Delete ${job.title}?`))
            return;

        try {

            await deleteJob(job.id);

            loadJobs();

        }

        catch (error) {

            console.error(error);

        }

    }

    const filteredJobs = jobs.filter(job =>

        job.title
            .toLowerCase()
            .includes(search.toLowerCase()) ||

        job.location
            .toLowerCase()
            .includes(search.toLowerCase()) ||

        job.required_skills
            .toLowerCase()
            .includes(search.toLowerCase())

    );

    return (

        <Box>

            <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
                mb={4}
            >

                <Box>

                    <Typography
                        variant="h4"
                        fontWeight={700}
                    >

                        Jobs

                    </Typography>

                    <Typography
                        color="text.secondary"
                    >

                        Manage all recruitment jobs

                    </Typography>

                </Box>

                <Button
                    variant="contained"
                    startIcon={<WorkRoundedIcon />}
                    sx={{
                        borderRadius: 3,
                        px: 3,
                        textTransform: "none",
                        fontWeight: 700
                    }}
                    onClick={() => {

                        setSelectedJob(null);

                        setOpenForm(true);

                    }}
                >

                    Add Job

                </Button>

            </Stack>

            <Grid
                container
                spacing={3}
                mb={4}
            >

                <Grid size={{ xs: 12, md: 4 }}>

                    <StatCard
                        title="Total Jobs"
                        value={jobs.length}
                        icon={<AssignmentRoundedIcon />}
                        color="#1976D2"
                        change=""
                    />

                </Grid>

                <Grid size={{ xs: 12, md: 4 }}>

                    <StatCard
                        title="Locations"
                        value={
                            new Set(
                                jobs.map(job => job.location)
                            ).size
                        }
                        icon={<LocationOnRoundedIcon />}
                        color="#43A047"
                        change=""
                    />

                </Grid>

                <Grid size={{ xs: 12, md: 4 }}>

                    <StatCard
                        title="Search Results"
                        value={filteredJobs.length}
                        icon={<SearchRoundedIcon />}
                        color="#FB8C00"
                        change=""
                    />

                </Grid>

            </Grid>

            <TextField

                fullWidth

                placeholder="Search by title, location or skills..."

                value={search}

                onChange={(e) =>
                    setSearch(e.target.value)
                }

                sx={{

                    mb: 4,

                    "& .MuiOutlinedInput-root": {

                        borderRadius: 3,

                        backgroundColor: "#fff"

                    }

                }}

                InputProps={{

                    startAdornment: (

                        <InputAdornment position="start">

                            <SearchRoundedIcon
                                color="primary"
                            />

                        </InputAdornment>

                    )

                }}

            />

            <JobList

                jobs={filteredJobs}

                loading={loading}

                onView={(job) => {

                    setSelectedJob(job);

                    setOpenDetails(true);

                }}

                onEdit={(job) => {

                    setSelectedJob(job);

                    setOpenForm(true);

                }}

                onDelete={handleDelete}

            />

            <JobForm

                open={openForm}

                onClose={() => {

                    setOpenForm(false);

                    loadJobs();

                }}

                job={selectedJob}

            />

            <JobDetails

                open={openDetails}

                onClose={() =>
                    setOpenDetails(false)
                }

                job={selectedJob}

            />

        </Box>

    );

}