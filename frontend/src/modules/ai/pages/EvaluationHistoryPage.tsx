import {
    Box,
    Typography,
    Stack,
    TextField,
    InputAdornment
} from "@mui/material";

import SearchRoundedIcon from "@mui/icons-material/SearchRounded";

import { useEffect, useState } from "react";

import EvaluationHistory from "../components/EvaluationHistory";
import EvaluationResult from "../components/EvaluationResult";

import {
    EvaluationHistory as EvaluationHistoryType,
    EvaluationDetails
} from "../types/evaluation";

import {
    getEvaluations,
    getEvaluation
} from "../services/aiService";

import { downloadEvaluationPDF } from "../utils/pdfGenerator";

export default function EvaluationHistoryPage() {

    const [evaluations, setEvaluations] =
        useState<EvaluationHistoryType[]>([]);

    const [loading, setLoading] =
        useState(false);

    const [search, setSearch] =
        useState("");

    const [openResult, setOpenResult] =
        useState(false);

    const [selectedEvaluation, setSelectedEvaluation] =
        useState<EvaluationDetails | null>(null);

    useEffect(() => {

        loadEvaluations();

    }, []);

    async function loadEvaluations() {

        try {

            setLoading(true);

            const data =
                await getEvaluations();

            setEvaluations(data);

        }

        catch (error) {

            console.error(error);

        }

        finally {

            setLoading(false);

        }

    }

    async function handleView(
        id: number
    ) {

        try {

            const data =
                await getEvaluation(id);

            setSelectedEvaluation(data);

            setOpenResult(true);

        }

        catch (error) {

            console.error(error);

        }

    }

    async function handleDownload(
        id: number
    ) {

        try {

            const data =
                await getEvaluation(id);

            downloadEvaluationPDF(data);

        }

        catch (error) {

            console.error("PDF Download Failed", error);

        }

    }

    const filteredEvaluations =
        evaluations.filter(item =>

            item.candidate
                .toLowerCase()
                .includes(search.toLowerCase())

            ||

            item.job
                .toLowerCase()
                .includes(search.toLowerCase())

            ||

            item.recommendation
                .toLowerCase()
                .includes(search.toLowerCase())

        );

    return (

        <Box>

            <Stack
                mb={4}
            >

                <Typography
                    variant="h4"
                    fontWeight={700}
                >

                    Evaluation History

                </Typography>

                <Typography
                    color="text.secondary"
                >

                    View all AI resume evaluations

                </Typography>

            </Stack>

            <TextField

                fullWidth

                placeholder="Search candidate, job or recommendation..."

                value={search}

                onChange={(e) =>
                    setSearch(e.target.value)
                }

                sx={{
                    mb: 3,

                    "& .MuiOutlinedInput-root": {

                        borderRadius: 3,

                        backgroundColor: "#fff"

                    }

                }}

                InputProps={{

                    startAdornment: (

                        <InputAdornment position="start">

                            <SearchRoundedIcon color="primary" />

                        </InputAdornment>

                    )

                }}

            />

            <EvaluationHistory

                evaluations={
                    filteredEvaluations
                }

                loading={loading}

                onView={handleView}

                onDownload={handleDownload}

            />

            <EvaluationResult

                open={openResult}

                onClose={() =>
                    setOpenResult(false)
                }

                evaluation={selectedEvaluation}

            />

        </Box>

    );

}