import {
    Box,
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    Divider,
    Paper,
    Stack,
    Typography,
    CircularProgress
} from "@mui/material";

import CloudUploadRoundedIcon from "@mui/icons-material/CloudUploadRounded";
import DescriptionRoundedIcon from "@mui/icons-material/DescriptionRounded";

import { useRef, useState } from "react";

import { uploadResume } from "../services/candidateService";

interface UploadResumeProps {

    open: boolean;

    onClose: () => void;

}

export default function UploadResume({

    open,

    onClose

}: UploadResumeProps) {

    const fileInputRef = useRef<HTMLInputElement>(null);

    const [file, setFile] = useState<File | null>(null);

    const [loading, setLoading] = useState(false);

    function handleBrowse() {

        fileInputRef.current?.click();

    }

    function handleFileChange(
        event: React.ChangeEvent<HTMLInputElement>
    ) {

        if (event.target.files?.length) {

            setFile(event.target.files[0]);

        }

    }

    async function handleUpload() {

        if (!file) return;

        try {

            setLoading(true);

            await uploadResume(file);

            alert("Resume uploaded successfully.");

            setFile(null);

            onClose();

            window.location.reload();

        }
        catch (error) {

            console.error(error);

            alert("Resume upload failed.");

        }
        finally {

            setLoading(false);

        }

    }

    return (

        <Dialog

            open={open}

            onClose={onClose}

            fullWidth

            maxWidth="sm"

        >

            <DialogTitle>

                Upload Resume

            </DialogTitle>

            <Divider />

            <DialogContent>

                <Paper

                    variant="outlined"

                    sx={{

                        p: 5,

                        borderStyle: "dashed",

                        borderWidth: 2,

                        borderRadius: 3,

                        textAlign: "center",

                        bgcolor: "#FAFBFC"

                    }}

                >

                    <CloudUploadRoundedIcon

                        sx={{

                            fontSize: 70,

                            color: "#1976D2",

                            mb: 2

                        }}

                    />

                    <Typography

                        variant="h6"

                        fontWeight={700}

                    >

                        Upload Resume

                    </Typography>

                    <Typography

                        color="text.secondary"

                        mt={1}

                    >

                        Supported formats: PDF, DOC, DOCX

                    </Typography>

                    <Button

                        variant="contained"

                        sx={{

                            mt: 3,

                            textTransform: "none"

                        }}

                        onClick={handleBrowse}

                    >

                        Browse Resume

                    </Button>

                    <input

                        hidden

                        ref={fileInputRef}

                        type="file"

                        accept=".pdf,.doc,.docx"

                        onChange={handleFileChange}

                    />

                </Paper>

                {

                    file && (

                        <Stack

                            direction="row"

                            spacing={2}

                            alignItems="center"

                            mt={3}

                        >

                            <DescriptionRoundedIcon

                                color="primary"

                            />

                            <Box>

                                <Typography

                                    fontWeight={600}

                                >

                                    {file.name}

                                </Typography>

                                <Typography

                                    variant="body2"

                                    color="text.secondary"

                                >

                                    {(file.size / 1024).toFixed(1)} KB

                                </Typography>

                            </Box>

                        </Stack>

                    )

                }

            </DialogContent>

            <DialogActions>

                <Button

                    onClick={onClose}

                    disabled={loading}

                >

                    Cancel

                </Button>

                <Button

                    variant="contained"

                    disabled={!file || loading}

                    onClick={handleUpload}

                >

                    {

                        loading

                            ?

                            <CircularProgress
                                size={20}
                                color="inherit"
                            />

                            :

                            "Upload Resume"

                    }

                </Button>

            </DialogActions>

        </Dialog>

    );

}