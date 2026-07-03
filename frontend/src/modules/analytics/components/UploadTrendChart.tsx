import {
    Paper,
    Typography,
    Skeleton,
    Box
} from "@mui/material";

import {
    ResponsiveContainer,
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip
} from "recharts";

interface UploadTrend {

    month: string;

    uploads: number;

}

interface Props {

    data: UploadTrend[];

    loading?: boolean;

}

export default function UploadTrendChart({

    data,

    loading = false

}: Props) {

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

                Candidate Upload Trend

            </Typography>

            {

                loading ?

                (

                    <Skeleton
                        variant="rounded"
                        height={320}
                    />

                )

                :

                (

                    <ResponsiveContainer
                        width="100%"
                        height={320}
                    >

                        <LineChart
                            data={data}
                        >

                            <CartesianGrid strokeDasharray="3 3" />

                            <XAxis dataKey="month" />

                            <YAxis />

                            <Tooltip />

                            <Line
                                type="monotone"
                                dataKey="uploads"
                                stroke="#1976D2"
                                strokeWidth={3}
                            />

                        </LineChart>

                    </ResponsiveContainer>

                )

            }

        </Paper>

    );

}