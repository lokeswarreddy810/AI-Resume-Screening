import {
    Box,
    CircularProgress,
    Grid,
    Typography
} from "@mui/material";

import { useEffect, useState } from "react";

import PeopleAltRoundedIcon from "@mui/icons-material/PeopleAltRounded";
import WorkRoundedIcon from "@mui/icons-material/WorkRounded";
import TrendingUpRoundedIcon from "@mui/icons-material/TrendingUpRounded";
import PsychologyRoundedIcon from "@mui/icons-material/PsychologyRounded";

import StatCard from "../../../components/dashboard/StatCard";

import { getAnalytics } from "../services/analyticsService";

import { AnalyticsResponse } from "../types/analytics";

import UploadTrendChart from "../components/UploadTrendChart";
import TopSkillsChart from "../components/TopSkillsChart";
import ScoreDistributionChart from "../components/ScoreDistributionChart";
import RecentUploadsTable from "../components/RecentUploadsTable";
import ActiveUsersTable from "../components/ActiveUsersTable";

export default function Analytics() {

    const [analytics, setAnalytics] =
        useState<AnalyticsResponse | null>(null);

    const [loading, setLoading] =
        useState(true);

    useEffect(() => {

        loadAnalytics();

    }, []);

    async function loadAnalytics() {

        try {

            setLoading(true);

            const data = await getAnalytics();

            setAnalytics(data);

        }

        catch (error) {

            console.error("Analytics Error :", error);

        }

        finally {

            setLoading(false);

        }

    }

    if (loading) {

        return (

            <Box
                display="flex"
                justifyContent="center"
                alignItems="center"
                minHeight="70vh"
            >

                <CircularProgress />

            </Box>

        );

    }

    return (

        <Box>

            <Typography
                variant="h4"
                fontWeight={700}
                mb={1}
            >

                Analytics Dashboard

            </Typography>

            <Typography
                color="text.secondary"
                mb={4}
            >

                AI Recruitment Reports & Business Insights

            </Typography>

            <Grid
                container
                spacing={3}
                mb={4}
            >

                <Grid size={{ xs: 12, sm: 6, lg: 3 }}>

                    <StatCard
                        title="Total Candidates"
                        value={analytics?.summary.total_candidates ?? 0}
                        icon={<PeopleAltRoundedIcon />}
                        color="#1976D2"
                    />

                </Grid>

                <Grid size={{ xs: 12, sm: 6, lg: 3 }}>

                    <StatCard
                        title="Total Jobs"
                        value={analytics?.summary.total_jobs ?? 0}
                        icon={<WorkRoundedIcon />}
                        color="#43A047"
                    />

                </Grid>

                <Grid size={{ xs: 12, sm: 6, lg: 3 }}>

                    <StatCard
                        title="Average Match Score"
                        value={`${analytics?.summary.average_match_score ?? 0}%`}
                        icon={<TrendingUpRoundedIcon />}
                        color="#7B1FA2"
                    />

                </Grid>

                <Grid size={{ xs: 12, sm: 6, lg: 3 }}>

                    <StatCard
                        title="AI Evaluations"
                        value={analytics?.summary.total_evaluations ?? 0}
                        icon={<PsychologyRoundedIcon />}
                        color="#FB8C00"
                    />

                </Grid>

            </Grid>

            <Grid
                container
                spacing={3}
                mb={4}
            >

                <Grid size={{ xs: 12, lg: 6 }}>

                    <UploadTrendChart
                        data={analytics?.upload_trend ?? []}
                    />

                </Grid>

                <Grid size={{ xs: 12, lg: 6 }}>

                    <TopSkillsChart
                        data={analytics?.top_skills ?? []}
                    />

                </Grid>

            </Grid>

            <Grid
                container
                spacing={3}
                mb={4}
            >

                <Grid size={{ xs: 12 }}>

                    <ScoreDistributionChart
                        data={analytics?.match_score_distribution ?? []}
                    />

                </Grid>

            </Grid>

            <Grid
                container
                spacing={3}
            >

                <Grid size={{ xs: 12, lg: 6 }}>

                    <RecentUploadsTable
                        uploads={analytics?.recent_uploads ?? []}
                    />

                </Grid>

                <Grid size={{ xs: 12, lg: 6 }}>

                    <ActiveUsersTable
                        users={analytics?.most_active_users ?? []}
                    />

                </Grid>

            </Grid>

        </Box>

    );

}