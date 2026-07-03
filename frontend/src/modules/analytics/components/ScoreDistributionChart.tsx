import {
    Paper,
    Typography,
    Skeleton,
    Box
} from "@mui/material";

import {
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    Tooltip,
    Legend
} from "recharts";

import { MatchScoreDistribution } from "../types/dashboard";

interface ScoreDistributionChartProps {

    data: MatchScoreDistribution[];

    loading?: boolean;

}

const COLORS = [

    "#EF5350",

    "#FFA726",

    "#FFEE58",

    "#66BB6A",

    "#42A5F5"

];

export default function ScoreDistributionChart({

    data,

    loading = false

}: ScoreDistributionChartProps) {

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

                Match Score Distribution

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

                        <PieChart>

                            <Pie

                                data={data}

                                dataKey="count"

                                nameKey="range"

                                cx="50%"

                                cy="50%"

                                outerRadius={110}

                                label

                            >

                                {

                                    data.map((_, index) => (

                                        <Cell

                                            key={index}

                                            fill={
                                                COLORS[
                                                    index % COLORS.length
                                                ]
                                            }

                                        />

                                    ))

                                }

                            </Pie>

                            <Tooltip />

                            <Legend />

                        </PieChart>

                    </ResponsiveContainer>

                )

            }

        </Paper>

    );

}