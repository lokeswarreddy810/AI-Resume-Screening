import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    Typography,
    Stack,
    Divider,
    Chip,
    Paper
} from "@mui/material";

import DownloadRoundedIcon from "@mui/icons-material/DownloadRounded";

import jsPDF from "jspdf";

import {
    EvaluationDetails
} from "../types/evaluation";

interface EvaluationResultProps {

    open: boolean;

    onClose: () => void;

    evaluation: EvaluationDetails | null;

}

export default function EvaluationResult({

    open,

    onClose,

    evaluation

}: EvaluationResultProps) {

    if (!evaluation) return null;

    const data = evaluation;

    function downloadReport() {

        const pdf = new jsPDF();

        let y = 20;

        pdf.setFontSize(20);
        pdf.text("AI Resume Evaluation Report", 20, y);

        y += 15;

        pdf.setFontSize(12);

        pdf.text(
            `Candidate : ${data.candidate}`,
            20,
            y
        );

        y += 8;

        pdf.text(
            `Job : ${data.job}`,
            20,
            y
        );

        y += 8;

        pdf.text(
            `Match Score : ${data.match_score}%`,
            20,
            y
        );

        y += 15;

        pdf.setFontSize(14);
        pdf.text("Strengths", 20, y);

        y += 8;

        pdf.setFontSize(12);

        const strengthLines = pdf.splitTextToSize(
            data.strengths || "-",
            170
        );

        pdf.text(strengthLines, 20, y);

        y += strengthLines.length * 7 + 10;

        pdf.setFontSize(14);
        pdf.text("Weaknesses", 20, y);

        y += 8;

        pdf.setFontSize(12);

        const weaknessLines = pdf.splitTextToSize(
            data.weaknesses || "-",
            170
        );

        pdf.text(weaknessLines, 20, y);

        y += weaknessLines.length * 7 + 10;

        pdf.setFontSize(14);
        pdf.text("Missing Skills", 20, y);

        y += 8;

        pdf.setFontSize(12);

        const missingLines = pdf.splitTextToSize(
            data.missing_skills || "-",
            170
        );

        pdf.text(missingLines, 20, y);

        y += missingLines.length * 7 + 10;

        pdf.setFontSize(14);
        pdf.text("Summary", 20, y);

        y += 8;

        pdf.setFontSize(12);

        const summaryLines = pdf.splitTextToSize(
            data.summary || "-",
            170
        );

        pdf.text(summaryLines, 20, y);

        y += summaryLines.length * 7 + 10;

        pdf.setFontSize(14);
        pdf.text("Recommendation", 20, y);

        y += 8;

        pdf.setFontSize(12);

        const recommendationLines = pdf.splitTextToSize(
            data.recommendation || "-",
            170
        );

        pdf.text(recommendationLines, 20, y);

        y += recommendationLines.length * 7 + 10;

        pdf.setFontSize(14);
        pdf.text("Interview Questions", 20, y);

        y += 10;

        pdf.setFontSize(12);

        if (data.interview_questions.length === 0) {

            pdf.text("No interview questions.", 20, y);

        }

        else {

            data.interview_questions.forEach(

                (question, index) => {

                    const text =
                        `${index + 1}. (${question.type}) ${question.question}`;

                    const lines =
                        pdf.splitTextToSize(
                            text,
                            170
                        );

                    if (y > 270) {

                        pdf.addPage();

                        y = 20;

                    }

                    pdf.text(lines, 20, y);

                    y += lines.length * 7 + 5;

                }

            );

        }

        pdf.save(
            `AI_Evaluation_${data.candidate.replace(/\s+/g, "_")}.pdf`
        );

    }

    return (

        <Dialog
            open={open}
            onClose={onClose}
            fullWidth
            maxWidth="md"
        >

            <DialogTitle>

                AI Evaluation Report

            </DialogTitle>

            <DialogContent dividers>

                <Stack spacing={3}>

                    <Paper sx={{ p: 2 }}>

                        <Typography variant="h6">

                            {data.candidate}

                        </Typography>

                        <Typography color="text.secondary">

                            {data.job}

                        </Typography>

                    </Paper>

                    <Stack
                        direction="row"
                        spacing={2}
                        alignItems="center"
                    >

                        <Typography fontWeight={700}>

                            Match Score

                        </Typography>

                        <Chip
                            color="primary"
                            label={`${data.match_score}%`}
                        />

                    </Stack>

                    <Divider />

                    <Stack spacing={1}>

                        <Typography variant="h6">

                            Strengths

                        </Typography>

                        <Typography>

                            {data.strengths || "-"}

                        </Typography>

                    </Stack>

                    <Divider />

                    <Stack spacing={1}>

                        <Typography variant="h6">

                            Weaknesses

                        </Typography>

                        <Typography>

                            {data.weaknesses || "-"}

                        </Typography>

                    </Stack>

                    <Divider />

                    <Stack spacing={1}>

                        <Typography variant="h6">

                            Missing Skills

                        </Typography>

                        <Typography>

                            {data.missing_skills || "-"}

                        </Typography>

                    </Stack>

                    <Divider />

                    <Stack spacing={1}>

                        <Typography variant="h6">

                            Summary

                        </Typography>

                        <Typography>

                            {data.summary || "-"}

                        </Typography>

                    </Stack>

                    <Divider />

                    <Stack spacing={1}>

                        <Typography variant="h6">

                            Recommendation

                        </Typography>

                        <Typography>

                            {data.recommendation || "-"}

                        </Typography>

                    </Stack>

                    <Divider />

                    <Stack spacing={2}>

                        <Typography variant="h6">

                            Interview Questions

                        </Typography>

                        {

                            data.interview_questions.length === 0

                                ? (

                                    <Typography>

                                        No interview questions.

                                    </Typography>

                                )

                                : (

                                    data.interview_questions.map(

                                        (question, index) => (

                                            <Paper
                                                key={index}
                                                sx={{
                                                    p: 2,
                                                    bgcolor: "#F8FAFC"
                                                }}
                                            >

                                                <Typography
                                                    fontWeight={700}
                                                    gutterBottom
                                                >

                                                    {question.type}

                                                </Typography>

                                                <Typography>

                                                    {question.question}

                                                </Typography>

                                            </Paper>

                                        )

                                    )

                                )

                        }

                    </Stack>

                </Stack>

            </DialogContent>

            <DialogActions>

                <Button
                    variant="outlined"
                    startIcon={<DownloadRoundedIcon />}
                    onClick={downloadReport}
                >

                    Download Report

                </Button>

                <Button
                    variant="contained"
                    onClick={onClose}
                >

                    Close

                </Button>

            </DialogActions>

        </Dialog>

    );

}