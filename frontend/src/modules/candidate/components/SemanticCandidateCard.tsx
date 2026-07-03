import {
    Card,
    CardContent,
    Typography,
    Stack,
    Chip,
    Box,
    LinearProgress
} from "@mui/material";

import EmojiEventsRoundedIcon from "@mui/icons-material/EmojiEventsRounded";
import PersonRoundedIcon from "@mui/icons-material/PersonRounded";
import WorkHistoryRoundedIcon from "@mui/icons-material/WorkHistoryRounded";

import { SemanticCandidate } from "../types/semanticSearch";

interface Props {

    candidate: SemanticCandidate;

    rank: number;

}

export default function SemanticCandidateCard({

    candidate,

    rank

}: Props) {

    function getRankEmoji() {

        if (rank === 1) return "🥇";

        if (rank === 2) return "🥈";

        if (rank === 3) return "🥉";

        return `#${rank}`;

    }

    function getRecommendation() {

        if (candidate.similarity >= 90)
            return "★★★★★ Excellent Match";

        if (candidate.similarity >= 75)
            return "★★★★ Very Good Match";

        if (candidate.similarity >= 60)
            return "★★★ Good Match";

        return "★★ Average Match";

    }

    return (

        <Card
            elevation={0}
            sx={{
                mb: 2,
                borderRadius: 4,
                border: "1px solid #E5E7EB"
            }}
        >

            <CardContent>

                <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                >

                    <Stack spacing={1}>

                        <Typography
                            variant="h6"
                            fontWeight={700}
                        >

                            {getRankEmoji()} {candidate.full_name}

                        </Typography>

                        <Stack
                            direction="row"
                            spacing={1}
                            alignItems="center"
                        >

                            <PersonRoundedIcon
                                fontSize="small"
                            />

                            <Typography>

                                {candidate.email}

                            </Typography>

                        </Stack>

                        <Stack
                            direction="row"
                            spacing={1}
                            alignItems="center"
                        >

                            <WorkHistoryRoundedIcon
                                fontSize="small"
                            />

                            <Typography>

                                {candidate.total_experience} Years Experience

                            </Typography>

                        </Stack>

                    </Stack>

                    <Box
                        textAlign="right"
                    >

                        <Typography
                            variant="h4"
                            color="primary"
                            fontWeight={700}
                        >

                            {candidate.similarity.toFixed(1)}%

                        </Typography>

                        <Typography
                            color="text.secondary"
                        >

                            Match Score

                        </Typography>

                    </Box>

                </Stack>

                <LinearProgress
                    variant="determinate"
                    value={candidate.similarity}
                    sx={{
                        mt: 3,
                        mb: 2,
                        height: 10,
                        borderRadius: 5
                    }}
                />

                <Stack
                    direction="row"
                    spacing={1}
                    flexWrap="wrap"
                    mb={2}
                >

                    {

                        candidate.skills
                            .split(",")
                            .map(skill => (

                                <Chip

                                    key={skill}

                                    label={skill.trim()}

                                    size="small"

                                />

                            ))

                    }

                </Stack>

                <Stack
                    direction="row"
                    spacing={1}
                    alignItems="center"
                >

                    <EmojiEventsRoundedIcon
                        color="warning"
                    />

                    <Typography
                        fontWeight={600}
                    >

                        {getRecommendation()}

                    </Typography>

                </Stack>

            </CardContent>

        </Card>

    );

}