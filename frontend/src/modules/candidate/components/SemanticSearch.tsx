import {
    Paper,
    Typography,
    TextField,
    Button,
    Stack,
    Box,
    CircularProgress
} from "@mui/material";

import PsychologyRoundedIcon from "@mui/icons-material/PsychologyRounded";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";

import { useState } from "react";

import {
    semanticSearch
} from "../services/candidateService";

import {
    SemanticCandidate
} from "../types/semanticSearch";

interface Props {

    onResults: (
        candidates: SemanticCandidate[]
    ) => void;

}

export default function SemanticSearch({

    onResults

}: Props) {

    const [query, setQuery] = useState("");

    const [loading, setLoading] = useState(false);

    async function handleSearch() {

        if (!query.trim()) return;

        try {

            setLoading(true);

            const result = await semanticSearch({

                query,

                top_k: 5

            });

            onResults(result.candidates);

        }

        catch (error) {

            console.error(error);

        }

        finally {

            setLoading(false);

        }

    }

    return (

        <Paper

            elevation={0}

            sx={{

                p: 4,

                borderRadius: 4,

                mb: 4,

                border: "1px solid #E5E7EB"

            }}

        >

            <Stack

                direction="row"

                spacing={2}

                alignItems="center"

                mb={3}

            >

                <PsychologyRoundedIcon

                    color="primary"

                    sx={{

                        fontSize: 34

                    }}

                />

                <Box>

                    <Typography

                        variant="h6"

                        fontWeight={700}

                    >

                        AI Semantic Search

                    </Typography>

                    <Typography

                        color="text.secondary"

                    >

                        Search candidates using natural language

                    </Typography>

                </Box>

            </Stack>

            <Stack

                direction="row"

                spacing={2}

            >

                <TextField

                    fullWidth

                    value={query}

                    placeholder="Find a Python developer with FastAPI and AWS experience..."

                    onChange={(e) =>

                        setQuery(e.target.value)

                    }

                />

                <Button

                    variant="contained"

                    onClick={handleSearch}

                    startIcon={

                        loading

                        ?

                        <CircularProgress

                            size={18}

                            color="inherit"

                        />

                        :

                        <SearchRoundedIcon />

                    }

                    sx={{

                        minWidth: 160,

                        borderRadius: 3

                    }}

                >

                    {

                        loading

                        ?

                        "Searching..."

                        :

                        "AI Search"

                    }

                </Button>

            </Stack>

        </Paper>

    );

}