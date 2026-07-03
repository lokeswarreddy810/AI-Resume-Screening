import {
    Box,
    Stack,
    Typography,
    Button,
    TextField,
    InputAdornment,
    Divider
} from "@mui/material";

import CloudUploadRoundedIcon from "@mui/icons-material/CloudUploadRounded";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";

import { useEffect, useState } from "react";

import CandidateList from "../components/CandidateList";
import CandidateForm from "../components/CandidateForm";
import CandidateDetails from "../components/CandidateDetails";
import UploadResume from "../components/UploadResume";
import DeleteCandidateDialog from "../components/DeleteCandidateDialog";

import SemanticSearch from "../components/SemanticSearch";
import SemanticCandidateCard from "../components/SemanticCandidateCard";

import AppSnackbar from "../../../components/common/AppSnackbar";

import { Candidate } from "../types/candidate";

import {
    SemanticCandidate
} from "../types/semanticSearch";

import {
    getCandidates,
    searchCandidates,
    deleteCandidate
} from "../services/candidateService";

export default function Candidates() {

    const [search, setSearch] = useState("");

    const [candidates, setCandidates] = useState<Candidate[]>([]);

    const [loading, setLoading] = useState(false);

    const [openForm, setOpenForm] = useState(false);

    const [openDetails, setOpenDetails] = useState(false);

    const [openUpload, setOpenUpload] = useState(false);

    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

    const [selectedCandidate, setSelectedCandidate] =
        useState<Candidate | null>(null);

    const [semanticCandidates, setSemanticCandidates] =
    useState<SemanticCandidate[]>([]);

    const [showSemanticResults, setShowSemanticResults] =
    useState(false);

    const [snackbar, setSnackbar] = useState({

        open: false,

        message: "",

        severity: "success" as
            | "success"
            | "error"
            | "warning"
            | "info"

    });

    useEffect(() => {

        loadCandidates();

    }, []);

    useEffect(() => {

        const timer = setTimeout(() => {

            if (search.trim() === "") {

                loadCandidates();

            }
            else {

                handleSearch();

            }

        }, 500);

        return () => clearTimeout(timer);

    }, [search]);

    async function loadCandidates() {

        try {

            setLoading(true);

            const data = await getCandidates();

            setCandidates(data);

        }
        catch (error) {

            console.error(error);

        }
        finally {

            setLoading(false);

        }

    }

    async function handleSearch() {

        try {

            setLoading(true);

            const data = await searchCandidates(search);

            setCandidates(data);

        }
        catch (error) {

            console.error(error);

        }
        finally {

            setLoading(false);

        }

    }

    async function confirmDelete() {

        if (!selectedCandidate) return;

        try {

            await deleteCandidate(selectedCandidate.id);

            setSnackbar({

                open: true,

                message: "Candidate deleted successfully.",

                severity: "success"

            });

            loadCandidates();

        }
        catch (error) {

            console.error(error);

            setSnackbar({

                open: true,

                message: "Unable to delete candidate.",

                severity: "error"

            });

        }

        setDeleteDialogOpen(false);

    }

    return (

        <Box>

            <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
                mb={4}
            >

                <Box>

                    <Typography
                        variant="h4"
                        fontWeight={700}
                    >
                        Candidates
                    </Typography>

                    <Typography color="text.secondary">
                        Manage all candidates and discover the best talent using AI.
                    </Typography>

                </Box>

                <Button
                    variant="contained"
                    startIcon={<CloudUploadRoundedIcon />}
                    onClick={() => setOpenUpload(true)}
                    sx={{
                        borderRadius: 3,
                        px: 3,
                        py: 1.3,
                        textTransform: "none",
                        fontWeight: 700
                    }}
                >
                    Upload Resume
                </Button>

            </Stack>

            <SemanticSearch

                onResults={(results) => {

                    setSemanticCandidates(results);

                    setShowSemanticResults(true);

                }}

            />

            {

                showSemanticResults && (

                    <Box mb={4}>

                        <Stack

                            direction="row"

                            justifyContent="space-between"

                            alignItems="center"

                            mb={2}

                        >

                            <Typography

                                variant="h5"

                                fontWeight={700}

                            >

                                🏆 AI Best Matches

                            </Typography>

                            <Button

                            variant="outlined"

                            onClick={() => {

                                setShowSemanticResults(false);

                            }}

                        >

                            Back to Candidates

                        </Button>

                    </Stack>

                    {

                        semanticCandidates.length === 0

                        ?

                        (

                            <Typography

                                color="text.secondary"

                            >

                                No matching candidates found.

                            </Typography>

                        )

                        :

                        (

                            semanticCandidates.map(

                                (candidate, index) => (

                                    <SemanticCandidateCard

                                        key={candidate.id}

                                        candidate={candidate}

                                        rank={index + 1}

                                    />

                                )

                            )

                        )

                    }

                </Box>

            )

        }

        <Divider sx={{ mb: 4 }} />

        <TextField

            fullWidth

            placeholder="Search candidate by name, email or skills..."

            value={search}

            onChange={(e) => {

                setShowSemanticResults(false);

                setSearch(e.target.value);

            }}

            sx={{

                mb: 3

            }}

            InputProps={{

                startAdornment: (

                    <InputAdornment position="start">

                        <SearchRoundedIcon />

                    </InputAdornment>

                )

            }}

        />

        {

            !showSemanticResults && (

                <CandidateList

                    candidates={candidates}

                    loading={loading}

                    onView={(candidate) => {

                        setSelectedCandidate(candidate);

                        setOpenDetails(true);

                    }}

                    onEdit={(candidate) => {

                        setSelectedCandidate(candidate);

                        setOpenForm(true);

                    }}

                    onDelete={(candidate) => {

                        setSelectedCandidate(candidate);

                        setDeleteDialogOpen(true);

                    }}

                />

            )

        }

            <CandidateForm

                open={openForm}

                onClose={() => {

                    setOpenForm(false);

                    loadCandidates();

                }}

                candidate={selectedCandidate}

            />

            <CandidateDetails

                open={openDetails}

                onClose={() => setOpenDetails(false)}

                candidate={selectedCandidate}

            />

            <UploadResume

                open={openUpload}

                onClose={() => {

                    setOpenUpload(false);

                    loadCandidates();

                }}

            />

            <DeleteCandidateDialog

                open={deleteDialogOpen}

                candidateName={selectedCandidate?.full_name ?? ""}

                onClose={() => setDeleteDialogOpen(false)}

                onConfirm={confirmDelete}

            />

            <AppSnackbar

                open={snackbar.open}

                message={snackbar.message}

                severity={snackbar.severity}

                onClose={() =>
                    setSnackbar({
                        ...snackbar,
                        open: false
                    })
                }

            />

        </Box>

    );

}