import {
    Box,
    Typography,
    Stack,
    Button,
    CircularProgress
} from "@mui/material";

import PeopleAltRoundedIcon from "@mui/icons-material/PeopleAltRounded";
import WorkRoundedIcon from "@mui/icons-material/WorkRounded";
import SmartToyRoundedIcon from "@mui/icons-material/SmartToyRounded";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import RefreshRoundedIcon from "@mui/icons-material/RefreshRounded";

import { useEffect, useState } from "react";

import StatCard from "../../../components/dashboard/StatCard";
import WelcomeBanner from "../../../components/dashboard/WelcomeBanner";
import AppSnackbar from "../../../components/common/AppSnackbar";

import TopSkillsChart from "../components/TopSkillsChart";
import ScoreDistributionChart from "../components/ScoreDistributionChart";
import RecentEvaluationTable from "../components/RecentEvaluationTable";
import TopCandidatesLeaderboard from "../components/TopCandidatesLeaderboard";

import { getDashboard } from "../services/analyticsService";
import { DashboardResponse } from "../types/dashboard";

export default function Dashboard() {

    const [dashboard, setDashboard] =
        useState<DashboardResponse | null>(null);

    const [loading, setLoading] =
        useState(true);

    const [refreshing, setRefreshing] =
        useState(false);

    const [snackbar, setSnackbar] =
        useState({

            open: false,

            message: "",

            severity: "success" as
                | "success"
                | "error"
                | "warning"
                | "info"

        });

    useEffect(() => {

        loadDashboard(true);

    }, []);

    async function loadDashboard(
        initialLoad = false
    ) {

        try {

            if (initialLoad) {

                setLoading(true);

            }
            else {

                setRefreshing(true);

            }

            const data = await getDashboard();

            setDashboard(data);

        }

        catch (error) {

            console.error(error);

            setSnackbar({

                open: true,

                message: "Failed to load dashboard.",

                severity: "error"

            });

        }

        finally {

            setLoading(false);

            setRefreshing(false);

        }

    }

    return (

        <Box
            sx={{
                width: "100%",
                py: 3,
                minHeight: "100vh",
                background: "#F4F7FC"
            }}
        >

            <WelcomeBanner />

            <Stack

                direction="row"

                justifyContent="space-between"

                alignItems="center"

                mb={4}

            >

                <Typography

                    variant="h4"

                    fontWeight={700}

                >

                    AI Recruitment Dashboard

                </Typography>

                <Button

                    variant="outlined"

                    startIcon={

                        refreshing

                            ?

                            <CircularProgress size={18} />

                            :

                            <RefreshRoundedIcon />

                    }

                    onClick={() =>
                        loadDashboard(false)
                    }

                    disabled={refreshing}

                    sx={{

                        borderRadius: 3,

                        textTransform: "none"

                    }}

                >

                    {

                        refreshing

                            ?

                            "Refreshing..."

                            :

                            "Refresh"

                    }

                </Button>

            </Stack>

            {/* KPI Cards */}

            <Box
                sx={{

                    display: "grid",

                    gridTemplateColumns: {

                        xs: "1fr",

                        sm: "repeat(2,1fr)",

                        lg: "repeat(4,1fr)"

                    },

                    gap: 3,

                    mb: 4

                }}
            >

                <StatCard

                    title="Total Candidates"

                    value={
                        dashboard?.summary.total_candidates ?? 0
                    }

                    loading={loading}

                    icon={<PeopleAltRoundedIcon />}

                    color="#1976D2"

                    change=""

                />

                <StatCard

                    title="Active Jobs"

                    value={
                        dashboard?.summary.total_jobs ?? 0
                    }

                    loading={loading}

                    icon={<WorkRoundedIcon />}

                    color="#43A047"

                    change=""

                />

                <StatCard

                    title="AI Evaluations"

                    value={
                        dashboard?.summary.total_evaluations ?? 0
                    }

                    loading={loading}

                    icon={<SmartToyRoundedIcon />}

                    color="#FB8C00"

                    change=""

                />

                <StatCard

                    title="Average Match Score"

                    value={`${dashboard?.summary.average_match_score?.toFixed(1) ?? 0}%`}

                    loading={loading}

                    icon={<CheckCircleRoundedIcon />}

                    color="#8E24AA"

                    change=""

                />

            </Box>

            {/* Charts */}

            <Box

                sx={{

                    display: "grid",

                    gridTemplateColumns: {

                        xs: "1fr",

                        lg: "1fr 1fr"

                    },

                    gap: 3,

                    mb: 4

                }}

            >

                <TopSkillsChart

                    data={
                        dashboard?.top_skills ?? []
                    }

                    loading={loading}

                />

                <ScoreDistributionChart

                    data={
                        dashboard?.match_score_distribution ?? []
                    }

                    loading={loading}

                />

            </Box>

            {/* Recent Evaluations + Leaderboard */}

            <Box

                sx={{

                    display: "grid",

                    gridTemplateColumns: {

                        xs: "1fr",

                        xl: "2fr 1fr"

                    },

                    gap: 3,

                    mb: 4

                }}

            >

                <RecentEvaluationTable

                    evaluations={
                        dashboard?.recent_evaluations ?? []
                    }

                    loading={loading}

                />

                <TopCandidatesLeaderboard

                    candidates={
                        dashboard?.top_candidates ?? []
                    }

                />

            </Box>

            <AppSnackbar

                open={snackbar.open}

                message={snackbar.message}

                severity={snackbar.severity}

                onClose={() =>

                    setSnackbar({

                        ...snackbar,

                        open: false

                    })

                }

            />

        </Box>

    );

}