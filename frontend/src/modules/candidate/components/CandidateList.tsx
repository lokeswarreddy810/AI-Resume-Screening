import {
    Avatar,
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

import { Candidate } from "../types/candidate";

interface CandidateListProps {

    candidates: Candidate[];

    loading: boolean;

    onView: (candidate: Candidate) => void;

    onEdit: (candidate: Candidate) => void;

    onDelete: (candidate: Candidate) => void;

}

export default function CandidateList({

    candidates,

    loading,

    onView,

    onEdit,

    onDelete

}: CandidateListProps) {

    const [page, setPage] = useState(0);

    const [rowsPerPage, setRowsPerPage] = useState(5);

    const handleChangePage = (
        event: unknown,
        newPage: number
    ) => {

        setPage(newPage);

    };

    const handleChangeRowsPerPage = (
        event: React.ChangeEvent<HTMLInputElement>
    ) => {

        setRowsPerPage(
            parseInt(event.target.value, 10)
        );

        setPage(0);

    };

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

                    Candidate List

                </Typography>

                <Button
                    variant="outlined"
                    size="small"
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

                candidates.length === 0 ?

                (

                    <Box
                        py={8}
                        textAlign="center"
                    >

                        <Typography
                            color="text.secondary"
                        >

                            No candidates found.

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

                                            <b>Candidate</b>

                                        </TableCell>

                                        <TableCell align="center">

                                            <b>Experience</b>

                                        </TableCell>

                                        <TableCell>

                                            <b>Skills</b>

                                        </TableCell>

                                        <TableCell align="center">

                                            <b>Phone</b>

                                        </TableCell>

                                        <TableCell align="center">

                                            <b>Actions</b>

                                        </TableCell>

                                    </TableRow>

                                </TableHead>

                                <TableBody>

                                    {

                                        candidates

                                            .slice(

                                                page * rowsPerPage,

                                                page * rowsPerPage + rowsPerPage

                                            )

                                            .map((row) => {

                                                const skills = row.skills

                                                    ? row.skills

                                                        .split(",")

                                                        .map(skill => skill.trim())

                                                    : [];
                                                     return (

                                                    <TableRow
                                                        key={row.id}
                                                        hover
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
                                                                        fontWeight: 700
                                                                    }}
                                                                >

                                                                    {row.full_name
                                                                        ?.charAt(0)
                                                                        .toUpperCase()}

                                                                </Avatar>

                                                                <Box>

                                                                    <Typography
                                                                        fontWeight={600}
                                                                    >

                                                                        {row.full_name}

                                                                    </Typography>

                                                                    <Typography
                                                                        variant="body2"
                                                                        color="text.secondary"
                                                                    >

                                                                        {row.email}

                                                                    </Typography>

                                                                </Box>

                                                            </Stack>

                                                        </TableCell>


                                                        <TableCell align="center">

                                                            {row.total_experience} Years

                                                        </TableCell>

                                                        <TableCell>

                                                            <Stack
                                                                direction="row"
                                                                spacing={1}
                                                                useFlexGap
                                                                flexWrap="wrap"
                                                            >

                                                                {

                                                                    skills
                                                                        .slice(0, 3)
                                                                        .map((skill) => (

                                                                            <Chip
                                                                                key={skill}
                                                                                label={skill}
                                                                                size="small"
                                                                                color="primary"
                                                                                variant="outlined"
                                                                            />

                                                                        ))

                                                                }

                                                                {

                                                                    skills.length > 3 && (

                                                                        <Chip
                                                                            label={`+${skills.length - 3}`}
                                                                            size="small"
                                                                        />

                                                                    )

                                                                }

                                                            </Stack>

                                                        </TableCell>

                                                        <TableCell align="center">

                                                            {row.phone || "-"}

                                                        </TableCell>

                                                        <TableCell align="center">

                                                            <IconButton
                                                                color="primary"
                                                                onClick={() => onView(row)}
                                                            >

                                                                <VisibilityRoundedIcon />

                                                            </IconButton>

                                                            <IconButton
                                                                color="success"
                                                                onClick={() => onEdit(row)}
                                                            >

                                                                <EditRoundedIcon />

                                                            </IconButton>

                                                            <IconButton
                                                                color="error"
                                                                onClick={() => onDelete(row)}
                                                            >

                                                                <DeleteRoundedIcon />

                                                            </IconButton>

                                                        </TableCell>

                                                    </TableRow>

                                                );

                                            })

                                    }

                                </TableBody>

                            </Table>

                        </TableContainer>

                        <TablePagination

                            component="div"

                            count={candidates.length}

                            page={page}

                            onPageChange={handleChangePage}

                            rowsPerPage={rowsPerPage}

                            onRowsPerPageChange={handleChangeRowsPerPage}

                            rowsPerPageOptions={[5, 10, 25]}

                        />

                    </>

                )

            }

        </Paper>

    );

}