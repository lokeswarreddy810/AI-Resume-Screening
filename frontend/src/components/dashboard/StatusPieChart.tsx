import {
    Paper,
    Typography,
    Box,
    Stack,
    Divider
} from "@mui/material";

import {
    PieChart,
    Pie,
    Cell,
    ResponsiveContainer,
    Tooltip
} from "recharts";

const data = [
    { name: "Shortlisted", value: 45 },
    { name: "Interview", value: 35 },
    { name: "Pending", value: 28 },
    { name: "Rejected", value: 20 }
];

const COLORS = [
    "#4CAF50",
    "#2196F3",
    "#FFC107",
    "#F44336"
];

const total = data.reduce((sum, item) => sum + item.value, 0);

export default function StatusPieChart() {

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

            <Typography
                variant="h5"
                fontWeight={700}
                mb={3}
            >
                Candidate Status
            </Typography>

            <Box
                sx={{
                    position: "relative",
                    height: 300,
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center"
                }}
            >

                <ResponsiveContainer
                    width="100%"
                    height="100%"
                >

                    <PieChart>

                        <Pie
                            data={data}
                            dataKey="value"
                            innerRadius={75}
                            outerRadius={120}
                            paddingAngle={3}
                            stroke="#fff"
                            strokeWidth={3}
                        >

                            {data.map((item, index) => (

                                <Cell
                                    key={item.name}
                                    fill={COLORS[index]}
                                />

                            ))}

                        </Pie>

                        <Tooltip />

                    </PieChart>

                </ResponsiveContainer>

                <Box
                    sx={{
                        position: "absolute",
                        textAlign: "center"
                    }}
                >

                    <Typography
                        variant="h3"
                        fontWeight={700}
                    >
                        {total}
                    </Typography>

                    <Typography
                        color="text.secondary"
                    >
                        Total
                    </Typography>

                </Box>

            </Box>

            <Divider sx={{ my: 2.5 }} />

            <Stack spacing={2}>

                {data.map((item, index) => (

                    <Stack
                        key={item.name}
                        direction="row"
                        justifyContent="space-between"
                        alignItems="center"
                    >

                        <Stack
                            direction="row"
                            spacing={1.5}
                            alignItems="center"
                        >

                            <Box
                                sx={{
                                    width: 12,
                                    height: 12,
                                    borderRadius: "50%",
                                    bgcolor: COLORS[index]
                                }}
                            />

                            <Typography
                                fontWeight={500}
                            >
                                {item.name}
                            </Typography>

                        </Stack>

                        <Typography
                            fontWeight={700}
                            fontSize={18}
                        >
                            {item.value}
                        </Typography>

                    </Stack>

                ))}

            </Stack>

        </Paper>

    );

}