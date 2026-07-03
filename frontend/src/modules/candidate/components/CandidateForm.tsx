import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    Button,
    Grid
} from "@mui/material";

import { useEffect, useState } from "react";

import { Candidate } from "../types/candidate";
import { updateCandidate } from "../services/candidateService";

interface CandidateFormProps {

    open: boolean;

    onClose: () => void;

    candidate: Candidate | null;

}

export default function CandidateForm({

    open,

    onClose,

    candidate

}: CandidateFormProps) {

    const [form, setForm] = useState({

        fullName: "",

        email: "",

        phone: "",

        experience: "",

        skills: "",

        education: ""

    });

    useEffect(() => {

        if (candidate) {

            setForm({

                fullName: candidate.full_name,

                email: candidate.email,

                phone: candidate.phone,

                experience: String(candidate.total_experience),

                skills: candidate.skills,

                education: candidate.education

            });

        }
        else {

            setForm({

                fullName: "",

                email: "",

                phone: "",

                experience: "",

                skills: "",

                education: ""

            });

        }

    }, [candidate]);

    function handleChange(
        e: React.ChangeEvent<HTMLInputElement>
    ) {

        setForm({

            ...form,

            [e.target.name]: e.target.value

        });

    }

    async function handleSubmit() {

        try {

            if (candidate) {

                await updateCandidate(

                    candidate.id,

                    {

                        full_name: form.fullName,

                        email: form.email,

                        phone: form.phone,

                        total_experience: Number(form.experience),

                        education: form.education,

                        skills: form.skills

                    }

                );

                alert("Candidate updated successfully.");

            }

            onClose();

            window.location.reload();

        }
        catch (error) {

            console.error(error);

            alert("Unable to update candidate.");

        }

    }

    return (

        <Dialog

            open={open}

            onClose={onClose}

            fullWidth

            maxWidth="md"

        >

            <DialogTitle>

                Edit Candidate

            </DialogTitle>

            <DialogContent>

                <Grid
                    container
                    spacing={2}
                    sx={{ mt: 1 }}
                >

                    <Grid size={{ xs: 12, md: 6 }}>

                        <TextField

                            fullWidth

                            label="Full Name"

                            name="fullName"

                            value={form.fullName}

                            onChange={handleChange}

                        />

                    </Grid>

                    <Grid size={{ xs: 12, md: 6 }}>

                        <TextField

                            fullWidth

                            label="Email"

                            name="email"

                            value={form.email}

                            onChange={handleChange}

                        />

                    </Grid>

                    <Grid size={{ xs: 12, md: 6 }}>

                        <TextField

                            fullWidth

                            label="Phone"

                            name="phone"

                            value={form.phone}

                            onChange={handleChange}

                        />

                    </Grid>

                    <Grid size={{ xs: 12, md: 6 }}>

                        <TextField

                            fullWidth

                            label="Experience"

                            name="experience"

                            value={form.experience}

                            onChange={handleChange}

                        />

                    </Grid>

                    <Grid size={{ xs: 12 }}>

                        <TextField

                            fullWidth

                            label="Skills"

                            name="skills"

                            value={form.skills}

                            onChange={handleChange}

                        />

                    </Grid>

                    <Grid size={{ xs: 12 }}>

                        <TextField

                            fullWidth

                            multiline

                            rows={3}

                            label="Education"

                            name="education"

                            value={form.education}

                            onChange={handleChange}

                        />

                    </Grid>

                </Grid>

            </DialogContent>

            <DialogActions>

                <Button
                    onClick={onClose}
                >
                    Cancel
                </Button>

                <Button

                    variant="contained"

                    onClick={handleSubmit}

                >
                    Save Changes
                </Button>

            </DialogActions>

        </Dialog>

    );

}