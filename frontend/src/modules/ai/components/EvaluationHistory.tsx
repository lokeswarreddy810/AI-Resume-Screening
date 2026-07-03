import {
    Paper,
    Typography,
    Stack,
    Divider,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Button,
    Box,
    CircularProgress,
    Chip,
    TablePagination
} from "@mui/material";

import VisibilityRoundedIcon from "@mui/icons-material/VisibilityRounded";
import DownloadRoundedIcon from "@mui/icons-material/DownloadRounded";

import { useState } from "react";

import { EvaluationHistory as EvaluationHistoryType } from "../types/evaluation";

interface EvaluationHistoryProps {

    evaluations: EvaluationHistoryType[];

    loading: boolean;

    onView: (id: number) => void;

    onDownload: (id: number) => void;

}

export default function EvaluationHistory({

    evaluations,

    loading,

    onView,

    onDownload

}: EvaluationHistoryProps) {

    const [page, setPage] = useState(0);

    const [rowsPerPage, setRowsPerPage] = useState(5);

    function getScoreColor(score: number) {

        if (score >= 80)
            return "success";

        if (score >= 60)
            return "warning";

        return "error";

    }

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

                    Evaluation History

                </Typography>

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

                evaluations.length === 0 ?

                (

                    <Box
                        py={8}
                        textAlign="center"
                    >

                        <Typography
                            color="text.secondary"
                        >

                            No evaluations found.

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

                                        <TableCell>

                                            <b>Job</b>

                                        </TableCell>

                                        <TableCell align="center">

                                            <b>Match Score</b>

                                        </TableCell>

                                        <TableCell align="center">

                                            <b>Recommendation</b>

                                        </TableCell>

                                        <TableCell align="center">

                                            <b>Date</b>

                                        </TableCell>

                                        <TableCell align="center">

                                            <b>Actions</b>

                                        </TableCell>

                                    </TableRow>

                                </TableHead>

                                <TableBody>

                                    {

                                        evaluations

                                            .slice(

                                                page * rowsPerPage,

                                                page * rowsPerPage + rowsPerPage

                                            )

                                            .map((row) => (

                                                <TableRow
                                                    key={row.id}
                                                    hover
                                                >

                                                    <TableCell>

                                                        {row.candidate}

                                                    </TableCell>

                                                    <TableCell>

                                                        {row.job}

                                                    </TableCell>

                                                    <TableCell align="center">

                                                        <Chip

                                                            label={`${row.match_score}%`}

                                                            color={getScoreColor(
                                                                row.match_score
                                                            )}

                                                        />

                                                    </TableCell>

                                                    <TableCell align="center">

                                                        {row.recommendation}

                                                    </TableCell>

                                                    <TableCell align="center">

                                                        {

                                                            new Date(
                                                                row.created_at
                                                            ).toLocaleDateString()

                                                        }

                                                    </TableCell>

                                                    <TableCell align="center">

                                                        <Stack
                                                            direction="row"
                                                            spacing={1}
                                                            justifyContent="center"
                                                        >

                                                            <Button

                                                                size="small"

                                                                variant="outlined"

                                                                startIcon={
                                                                    <VisibilityRoundedIcon />
                                                                }

                                                                onClick={() =>
                                                                    onView(row.id)
                                                                }

                                                            >

                                                                View

                                                            </Button>

                                                            <Button

                                                                size="small"

                                                                variant="contained"

                                                                color="success"

                                                                startIcon={
                                                                    <DownloadRoundedIcon />
                                                                }

                                                                onClick={() =>
                                                                    onDownload(row.id)
                                                                }

                                                            >

                                                                PDF

                                                            </Button>

                                                        </Stack>

                                                    </TableCell>

                                                </TableRow>

                                            ))

                                    }

                                </TableBody>

                            </Table>

                        </TableContainer>

                        <TablePagination

                            component="div"

                            count={evaluations.length}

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