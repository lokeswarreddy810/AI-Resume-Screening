import {
    Avatar,
    Chip,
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

import PersonRoundedIcon from "@mui/icons-material/PersonRounded";

import { RecentEvaluation } from "../types/dashboard";

interface Props {

    evaluations: RecentEvaluation[];

    loading?: boolean;

}

function getRecommendation(score: number) {

    if (score >= 80) {

        return {
            label: "Highly Recommended",
            color: "success" as const
        };

    }

    if (score >= 60) {

        return {
            label: "Recommended",
            color: "primary" as const
        };

    }

    if (score >= 40) {

        return {
            label: "Average",
            color: "warning" as const
        };

    }

    return {
        label: "Low Match",
        color: "error" as const
    };

}

export default function RecentEvaluationTable({

    evaluations

}: Props) {

    return (

        <Paper
            elevation={0}
            sx={{
                borderRadius: 4,
                p: 3,
                border: "1px solid #E5E7EB"
            }}
        >

            <Typography
                variant="h6"
                fontWeight={700}
                mb={3}
            >

                Recent AI Evaluations

            </Typography>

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

                            <TableCell>

                                <b>Score</b>

                            </TableCell>

                            <TableCell>

                                <b>Recommendation</b>

                            </TableCell>

                        </TableRow>

                    </TableHead>

                    <TableBody>

                        {

                            evaluations.map((item, index) => {

                                const recommendation =
                                    getRecommendation(
                                        item.match_score
                                    );

                                return (

                                    <TableRow
                                        key={index}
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
                                                        bgcolor:
                                                            "#1976D2"
                                                    }}
                                                >

                                                    <PersonRoundedIcon />

                                                </Avatar>

                                                {item.candidate}

                                            </Stack>

                                        </TableCell>

                                        <TableCell>

                                            {item.job}

                                        </TableCell>

                                        <TableCell>

                                            <Chip

                                                color="primary"

                                                label={`${item.match_score}%`}

                                            />

                                        </TableCell>

                                        <TableCell>

                                            <Chip

                                                color={
                                                    recommendation.color
                                                }

                                                label={
                                                    recommendation.label
                                                }

                                            />

                                        </TableCell>

                                    </TableRow>

                                );

                            })

                        }

                    </TableBody>

                </Table>

            </TableContainer>

        </Paper>

    );

}