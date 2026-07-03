import {
    Avatar,
    Box,
    Button,
    Chip,
    Divider,
    Paper,
    Stack,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Typography
} from "@mui/material";

import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";

const rows = [
    {
        id: 1,
        job: "Python Developer",
        company: "Infosys",
        experience: "3 Years",
        openings: 5,
        status: "Open"
    },
    {
        id: 2,
        job: "React Developer",
        company: "TCS",
        experience: "2 Years",
        openings: 3,
        status: "Open"
    },
    {
        id: 3,
        job: "AI Engineer",
        company: "Google",
        experience: "5 Years",
        openings: 2,
        status: "Hiring"
    },
    {
        id: 4,
        job: "Backend Developer",
        company: "Microsoft",
        experience: "4 Years",
        openings: 1,
        status: "Closed"
    },
    {
        id: 5,
        job: "Full Stack Developer",
        company: "Amazon",
        experience: "3 Years",
        openings: 6,
        status: "Open"
    }
];

export default function RecentJobs() {

    return (

        <Paper
            elevation={0}
            sx={{
                borderRadius: 4,
                border: "1px solid #E5E7EB",
                overflow: "hidden",
                height: "100%"
            }}
        >

            {/* Header */}

            <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
                sx={{
                    px: 3,
                    py: 2.5
                }}
            >

                <Box>

                    <Typography
                        variant="h5"
                        fontWeight={700}
                    >
                        Recent Jobs
                    </Typography>

                    <Typography
                        variant="body2"
                        color="text.secondary"
                    >
                        {rows.length} Active Job Openings
                    </Typography>

                </Box>

                <Button
                    endIcon={<ArrowForwardRoundedIcon />}
                    sx={{
                        textTransform: "none",
                        fontWeight: 600
                    }}
                >
                    View All
                </Button>

            </Stack>

            <Divider />

            <TableContainer
                sx={{
                    width: "100%"
                }}
            >

                <Table
                    sx={{
                        width: "100%",
                        tableLayout: "fixed"
                    }}
                >

                    <TableHead>

                        <TableRow
                            sx={{
                                backgroundColor: "#F8FAFC"
                            }}
                        >

                            <TableCell
                                sx={{
                                    width: "45%",
                                    fontWeight: 700,
                                    fontSize: 15
                                }}
                            >
                                Job
                            </TableCell>

                            <TableCell
                                align="center"
                                sx={{
                                    width: "20%",
                                    fontWeight: 700,
                                    fontSize: 15
                                }}
                            >
                                Experience
                            </TableCell>

                            <TableCell
                                align="center"
                                sx={{
                                    width: "15%",
                                    fontWeight: 700,
                                    fontSize: 15
                                }}
                            >
                                Openings
                            </TableCell>

                            <TableCell
                                align="center"
                                sx={{
                                    width: "20%",
                                    fontWeight: 700,
                                    fontSize: 15
                                }}
                            >
                                Status
                            </TableCell>

                        </TableRow>

                    </TableHead>

                    <TableBody>

                        {rows.map((row) => {

                            const color =
                                row.status === "Open"
                                    ? "success"
                                    : row.status === "Hiring"
                                    ? "primary"
                                    : "error";

                            return (

                                <TableRow
                                    key={row.id}
                                    hover
                                    sx={{
                                        height: 82
                                    }}
                                >

                                    <TableCell>

                                        <Stack
                                            direction="row"
                                            spacing={2}
                                            alignItems="center"
                                        >

                                            <Avatar
                                                sx={{
                                                    bgcolor: "#1976D2",
                                                    width: 42,
                                                    height: 42,
                                                    fontWeight: 700
                                                }}
                                            >
                                                {row.job.charAt(0)}
                                            </Avatar>

                                            <Box>

                                                <Typography
                                                    fontWeight={600}
                                                    fontSize={15}
                                                >
                                                    {row.job}
                                                </Typography>

                                                <Typography
                                                    variant="body2"
                                                    color="text.secondary"
                                                    sx={{
                                                        fontSize: 13
                                                    }}
                                                >
                                                    {row.company}
                                                </Typography>

                                            </Box>

                                        </Stack>

                                    </TableCell>

                                    <TableCell align="center">

                                        <Typography
                                            fontWeight={600}
                                        >
                                            {row.experience}
                                        </Typography>

                                    </TableCell>

                                    <TableCell align="center">

                                        <Typography
                                            color="primary"
                                            fontWeight={700}
                                            fontSize={18}
                                        >
                                            {row.openings}
                                        </Typography>

                                    </TableCell>

                                    <TableCell align="center">

                                        <Chip
                                            label={row.status}
                                            color={color}
                                            size="small"
                                            sx={{
                                                minWidth: 90,
                                                fontWeight: 600,
                                                borderRadius: 2
                                            }}
                                        />

                                    </TableCell>

                                </TableRow>

                            );

                        })}

                    </TableBody>

                </Table>

            </TableContainer>

        </Paper>

    );

}