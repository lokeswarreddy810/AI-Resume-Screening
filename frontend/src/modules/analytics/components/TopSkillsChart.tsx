import {
    Paper,
    Typography,
    Skeleton,
    Box
} from "@mui/material";

import {
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip
} from "recharts";

import { SkillCount } from "../types/dashboard";

interface TopSkillsChartProps {

    data: SkillCount[];

    loading?: boolean;

}

export default function TopSkillsChart({

    data,

    loading = false

}: TopSkillsChartProps) {

    const chartData = data.slice(0, 8);

    return (

        <Paper
            sx={{
                p: 3,
                borderRadius: 3,
                height: 420
            }}
        >

            <Typography
                variant="h6"
                fontWeight={700}
                mb={3}
            >

                Top Skills

            </Typography>

            {

                loading ?

                (

                    <Box>

                        <Skeleton
                            variant="rounded"
                            height={320}
                        />

                    </Box>

                )

                :

                (

                    <ResponsiveContainer
                        width="100%"
                        height={320}
                    >

                        <BarChart
                            data={chartData}
                        >

                            <CartesianGrid
                                strokeDasharray="3 3"
                            />

                            <XAxis
                                dataKey="skill"
                            />

                            <YAxis />

                            <Tooltip />

                            <Bar
                                dataKey="count"
                                fill="#1976D2"
                                radius={[6, 6, 0, 0]}
                            />

                        </BarChart>

                    </ResponsiveContainer>

                )

            }

        </Paper>

    );

}