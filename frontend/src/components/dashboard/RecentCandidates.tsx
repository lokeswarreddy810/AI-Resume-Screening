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
        name: "John Smith",
        email: "john@gmail.com",
        score: 92,
        status: "Shortlisted"
    },
    {
        id: 2,
        name: "David Johnson",
        email: "david@gmail.com",
        score: 84,
        status: "Interview"
    },
    {
        id: 3,
        name: "Alex Brown",
        email: "alex@gmail.com",
        score: 75,
        status: "Pending"
    },
    {
        id: 4,
        name: "Emma Wilson",
        email: "emma@gmail.com",
        score: 95,
        status: "Shortlisted"
    },
    {
        id: 5,
        name: "Sophia Lee",
        email: "sophia@gmail.com",
        score: 62,
        status: "Rejected"
    }
];

export default function RecentCandidates() {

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
                        Recent Candidates
                    </Typography>

                    <Typography
                        variant="body2"
                        color="text.secondary"
                    >
                        {rows.length} Recently Screened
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
                                background: "#F8FAFC"
                            }}
                        >

                            <TableCell
                                sx={{
                                    width: "60%",
                                    fontWeight: 700,
                                    fontSize: 15
                                }}
                            >
                                Candidate
                            </TableCell>

                            <TableCell
                                align="center"
                                sx={{
                                    width: "18%",
                                    fontWeight: 700,
                                    fontSize: 15
                                }}
                            >
                                AI Score
                            </TableCell>

                            <TableCell
                                align="center"
                                sx={{
                                    width: "22%",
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
                                row.status === "Shortlisted"
                                    ? "success"
                                    : row.status === "Rejected"
                                    ? "error"
                                    : row.status === "Interview"
                                    ? "primary"
                                    : "warning";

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
                                                {row.name.charAt(0)}
                                            </Avatar>

                                            <Box>

                                                <Typography
                                                    fontWeight={600}
                                                    fontSize={15}
                                                >
                                                    {row.name}
                                                </Typography>

                                                <Typography
                                                    variant="body2"
                                                    color="text.secondary"
                                                    sx={{
                                                        fontSize: 13
                                                    }}
                                                >
                                                    {row.email}
                                                </Typography>

                                            </Box>

                                        </Stack>

                                    </TableCell>

                                    <TableCell align="center">

                                        <Typography
                                            color="primary"
                                            fontWeight={700}
                                            fontSize={18}
                                        >
                                            {row.score}%
                                        </Typography>

                                    </TableCell>

                                    <TableCell align="center">

                                        <Chip
                                            label={row.status}
                                            color={color}
                                            size="small"
                                            sx={{
                                                minWidth: 105,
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