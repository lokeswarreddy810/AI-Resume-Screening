import {
    Paper,
    Typography,
    Box,
    Stack,
    Chip,
    Divider
} from "@mui/material";

import TrendingUpRoundedIcon from "@mui/icons-material/TrendingUpRounded";

import {
    ResponsiveContainer,
    AreaChart,
    Area,
    Line,
    CartesianGrid,
    XAxis,
    YAxis,
    Tooltip
} from "recharts";

const data = [
    { month: "Jan", resumes: 120 },
    { month: "Feb", resumes: 180 },
    { month: "Mar", resumes: 240 },
    { month: "Apr", resumes: 210 },
    { month: "May", resumes: 320 },
    { month: "Jun", resumes: 410 },
    { month: "Jul", resumes: 460 }
];

export default function TrendChart() {

    return (

        <Paper
            elevation={0}
            sx={{
                borderRadius: 4,
                border: "1px solid #E5E7EB",
                p: 3,
                height: "100%"
            }}
        >

            <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
                mb={3}
            >

                <Box>

                    <Typography
                        variant="h5"
                        fontWeight={700}
                    >
                        Resume Screening Trend
                    </Typography>

                    <Typography
                        color="text.secondary"
                        mt={0.5}
                    >
                        Monthly AI resume screening analytics
                    </Typography>

                </Box>

                <Chip
                    color="success"
                    icon={<TrendingUpRoundedIcon />}
                    label="+18% Growth"
                    sx={{
                        fontWeight: 700
                    }}
                />

            </Stack>

            <Box
                sx={{
                    height: 300
                }}
            >

                <ResponsiveContainer
                    width="100%"
                    height="100%"
                >

                    <AreaChart
                        data={data}
                    >

                        <defs>

                            <linearGradient
                                id="resumeFill"
                                x1="0"
                                y1="0"
                                x2="0"
                                y2="1"
                            >

                                <stop
                                    offset="5%"
                                    stopColor="#1976D2"
                                    stopOpacity={0.35}
                                />

                                <stop
                                    offset="95%"
                                    stopColor="#1976D2"
                                    stopOpacity={0}
                                />

                            </linearGradient>

                        </defs>

                        <CartesianGrid
                            strokeDasharray="4 4"
                            vertical={false}
                        />

                        <XAxis
                            dataKey="month"
                            tickLine={false}
                            axisLine={false}
                        />

                        <YAxis
                            tickLine={false}
                            axisLine={false}
                        />

                        <Tooltip />

                        <Area
                            type="monotone"
                            dataKey="resumes"
                            fill="url(#resumeFill)"
                            stroke="#1976D2"
                            strokeWidth={3}
                        />

                        <Line
                            type="monotone"
                            dataKey="resumes"
                            stroke="#1976D2"
                            strokeWidth={3}
                            dot={{
                                r: 5
                            }}
                        />

                    </AreaChart>

                </ResponsiveContainer>

            </Box>

            <Divider sx={{ my: 3 }} />

            <Stack
                direction="row"
                justifyContent="space-between"
                textAlign="center"
            >

                <Box>

                    <Typography
                        variant="body2"
                        color="text.secondary"
                    >
                        Total Resumes
                    </Typography>

                    <Typography
                        variant="h4"
                        fontWeight={700}
                    >
                        1,940
                    </Typography>

                </Box>

                <Box>

                    <Typography
                        variant="body2"
                        color="text.secondary"
                    >
                        Average / Month
                    </Typography>

                    <Typography
                        variant="h4"
                        fontWeight={700}
                    >
                        277
                    </Typography>

                </Box>

                <Box>

                    <Typography
                        variant="body2"
                        color="text.secondary"
                    >
                        Highest Month
                    </Typography>

                    <Typography
                        variant="h4"
                        fontWeight={700}
                    >
                        Jul
                    </Typography>

                </Box>

            </Stack>

        </Paper>

    );

}