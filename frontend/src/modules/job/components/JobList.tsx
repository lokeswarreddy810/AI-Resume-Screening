import {
    Box,
    Button,
    Chip,
    CircularProgress,
    Divider,
    IconButton,
    Paper,
    Stack,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TablePagination,
    TableRow,
    Typography
} from "@mui/material";

import VisibilityRoundedIcon from "@mui/icons-material/VisibilityRounded";
import EditRoundedIcon from "@mui/icons-material/EditRounded";
import DeleteRoundedIcon from "@mui/icons-material/DeleteRounded";

import { useState } from "react";

import { Job } from "../types/job";

interface JobListProps {

    jobs: Job[];

    loading: boolean;

    onView: (job: Job) => void;

    onEdit: (job: Job) => void;

    onDelete: (job: Job) => void;

}

export default function JobList({

    jobs,

    loading,

    onView,

    onEdit,

    onDelete

}: JobListProps) {

    const [page, setPage] = useState(0);

    const [rowsPerPage, setRowsPerPage] = useState(5);

    function handleChangePage(
        event: unknown,
        newPage: number
    ) {

        setPage(newPage);

    }

    function handleChangeRowsPerPage(
        event: React.ChangeEvent<HTMLInputElement>
    ) {

        setRowsPerPage(
            parseInt(event.target.value, 10)
        );

        setPage(0);

    }

    return (

        <Paper
            elevation={0}
            sx={{
                borderRadius: 4,
                border: "1px solid #E5E7EB",
                overflow: "hidden"
            }}
        >

            <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
                p={3}
            >

                <Typography
                    variant="h6"
                    fontWeight={700}
                >

                    Job List

                </Typography>

                <Button
                    size="small"
                    variant="outlined"
                >

                    Export

                </Button>

            </Stack>

            <Divider />

            {

                loading ?

                (

                    <Box
                        py={8}
                        textAlign="center"
                    >

                        <CircularProgress />

                    </Box>

                )

                :

                jobs.length === 0 ?

                (

                    <Box
                        py={8}
                        textAlign="center"
                    >

                        <Typography
                            color="text.secondary"
                        >

                            No jobs available.

                        </Typography>

                    </Box>

                )

                :

                (

                    <>

                        <TableContainer>

                            <Table>

                                <TableHead>

                                    <TableRow>

                                        <TableCell>

                                            <b>Job Title</b>

                                        </TableCell>

                                        <TableCell>

                                            <b>Skills</b>

                                        </TableCell>

                                        <TableCell align="center">

                                            <b>Experience</b>

                                        </TableCell>

                                        <TableCell align="center">

                                            <b>Location</b>

                                        </TableCell>

                                        <TableCell align="center">

                                            <b>Type</b>

                                        </TableCell>

                                        <TableCell align="center">

                                            <b>Actions</b>

                                        </TableCell>

                                    </TableRow>

                                </TableHead>

                                <TableBody>

                                    {

                                        jobs

                                            .slice(

                                                page * rowsPerPage,

                                                page * rowsPerPage + rowsPerPage

                                            )

                                            .map((job) => (

                                                <TableRow
                                                    key={job.id}
                                                    hover
                                                >

                                                    <TableCell>

                                                        <Typography
                                                            fontWeight={600}
                                                        >

                                                            {job.title}

                                                        </Typography>

                                                    </TableCell>

                                                    <TableCell>

                                                        <Stack
                                                            direction="row"
                                                            spacing={1}
                                                            useFlexGap
                                                            flexWrap="wrap"
                                                        >

                                                            {

                                                                job.required_skills

                                                                    .split(",")

                                                                    .slice(0, 3)

                                                                    .map((skill) => (

                                                                        <Chip
                                                                            key={skill}
                                                                            label={skill.trim()}
                                                                            size="small"
                                                                            color="primary"
                                                                            variant="outlined"
                                                                        />

                                                                    ))

                                                            }

                                                        </Stack>

                                                    </TableCell>

                                                    <TableCell align="center">

                                                        {job.experience_required} Years

                                                    </TableCell>

                                                    <TableCell align="center">

                                                        {job.location}

                                                    </TableCell>

                                                    <TableCell align="center">

                                                        <Chip
                                                            label={job.employment_type}
                                                            color="success"
                                                            size="small"
                                                        />

                                                    </TableCell>

                                                    <TableCell align="center">

                                                        <IconButton
                                                            color="primary"
                                                            onClick={() => onView(job)}
                                                        >

                                                            <VisibilityRoundedIcon />

                                                        </IconButton>

                                                        <IconButton
                                                            color="success"
                                                            onClick={() => onEdit(job)}
                                                        >

                                                            <EditRoundedIcon />

                                                        </IconButton>

                                                        <IconButton
                                                            color="error"
                                                            onClick={() => onDelete(job)}
                                                        >

                                                            <DeleteRoundedIcon />

                                                        </IconButton>

                                                    </TableCell>

                                                </TableRow>

                                            ))

                                    }

                                </TableBody>

                            </Table>

                        </TableContainer>

                        <TablePagination

                            component="div"

                            count={jobs.length}

                            page={page}

                            rowsPerPage={rowsPerPage}

                            onPageChange={handleChangePage}

                            onRowsPerPageChange={handleChangeRowsPerPage}

                            rowsPerPageOptions={[5, 10, 25]}

                        />

                    </>

                )

            }

        </Paper>

    );

}