import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    Grid,
    MenuItem,
    TextField
} from "@mui/material";

import { useEffect, useState } from "react";

import { Job } from "../types/job";

import {
    createJob,
    updateJob
} from "../services/jobService";

interface JobFormProps {

    open: boolean;

    onClose: () => void;

    job: Job | null;

}

export default function JobForm({

    open,

    onClose,

    job

}: JobFormProps) {

    const [form, setForm] = useState({

        title: "",

        required_skills: "",

        experience_required: 0,

        location: "",

        employment_type: "FULL_TIME",

        description: ""

    });

    useEffect(() => {

        if (job) {

            setForm({

                title: job.title,

                required_skills: job.required_skills,

                experience_required: job.experience_required,

                location: job.location,

                employment_type: job.employment_type,

                description: job.description

            });

        }
        else {

            setForm({

                title: "",

                required_skills: "",

                experience_required: 0,

                location: "",

                employment_type: "FULL_TIME",

                description: ""

            });

        }

    }, [job]);

    function handleChange(

        e: React.ChangeEvent<HTMLInputElement>

    ) {

        setForm({

            ...form,

            [e.target.name]:

                e.target.name === "experience_required"

                    ? Number(e.target.value)

                    : e.target.value

        });

    }

    async function handleSubmit() {

        try {

            if (job) {

                await updateJob(

                    job.id,

                    form

                );

            }
            else {

                await createJob(form);

            }

            onClose();

        }
        catch (error) {

            console.error(error);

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

                {job ? "Edit Job" : "Add Job"}

            </DialogTitle>

            <DialogContent>

                <Grid
                    container
                    spacing={2}
                    sx={{ mt: 1 }}
                >

                    <Grid size={{ xs: 12 }}>

                        <TextField

                            fullWidth

                            label="Job Title"

                            name="title"

                            value={form.title}

                            onChange={handleChange}

                        />

                    </Grid>

                    <Grid size={{ xs: 12 }}>

                        <TextField

                            fullWidth

                            label="Required Skills"

                            name="required_skills"

                            value={form.required_skills}

                            onChange={handleChange}

                            placeholder="Python, FastAPI, Docker"

                        />

                    </Grid>

                    <Grid size={{ xs: 6 }}>

                        <TextField

                            fullWidth

                            type="number"

                            label="Experience"

                            name="experience_required"

                            value={form.experience_required}

                            onChange={handleChange}

                        />

                    </Grid>

                    <Grid size={{ xs: 6 }}>

                        <TextField

                            fullWidth

                            label="Location"

                            name="location"

                            value={form.location}

                            onChange={handleChange}

                        />

                    </Grid>

                    <Grid size={{ xs: 12 }}>

                        <TextField

                            select

                            fullWidth

                            label="Employment Type"

                            name="employment_type"

                            value={form.employment_type}

                            onChange={handleChange}

                        >

                            <MenuItem value="FULL_TIME">

                                Full Time

                            </MenuItem>

                            <MenuItem value="PART_TIME">

                                Part Time

                            </MenuItem>

                            <MenuItem value="CONTRACT">

                                Contract

                            </MenuItem>

                            <MenuItem value="INTERNSHIP">

                                Internship

                            </MenuItem>

                        </TextField>

                    </Grid>

                    <Grid size={{ xs: 12 }}>

                        <TextField

                            fullWidth

                            multiline

                            rows={5}

                            label="Description"

                            name="description"

                            value={form.description}

                            onChange={handleChange}

                        />

                    </Grid>

                </Grid>

            </DialogContent>

            <DialogActions>

                <Button onClick={onClose}>

                    Cancel

                </Button>

                <Button

                    variant="contained"

                    onClick={handleSubmit}

                >

                    {job ? "Update Job" : "Create Job"}

                </Button>

            </DialogActions>

        </Dialog>

    );

}