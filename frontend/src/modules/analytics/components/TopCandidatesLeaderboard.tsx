import {
    Avatar,
    Chip,
    List,
    ListItem,
    ListItemAvatar,
    ListItemText,
    Paper,
    Typography,
    LinearProgress,
    Stack
} from "@mui/material";

import EmojiEventsRoundedIcon from "@mui/icons-material/EmojiEventsRounded";

import { TopCandidate } from "../types/dashboard";

interface Props {

    candidates: TopCandidate[];

}

function medal(index: number) {

    if (index === 0) return "🥇";

    if (index === 1) return "🥈";

    if (index === 2) return "🥉";

    return `#${index + 1}`;

}

export default function TopCandidatesLeaderboard({

    candidates

}: Props) {

    return (

        <Paper
            elevation={0}
            sx={{
                p: 3,
                borderRadius: 4,
                border: "1px solid #E5E7EB",
                height: "100%"
            }}
        >

            <Stack
                direction="row"
                spacing={1}
                alignItems="center"
                mb={3}
            >

                <EmojiEventsRoundedIcon
                    sx={{
                        color: "#FFB300"
                    }}
                />

                <Typography
                    variant="h6"
                    fontWeight={700}
                >

                    Resume Ranking Leaderboard

                </Typography>

            </Stack>

            <List>

                {

                    candidates.map((candidate, index) => (

                        <ListItem
                            key={index}
                            divider
                        >

                            <ListItemAvatar>

                                <Avatar
                                    sx={{
                                        bgcolor: "#1976D2"
                                    }}
                                >

                                    {candidate.candidate
                                        .charAt(0)
                                        .toUpperCase()}

                                </Avatar>

                            </ListItemAvatar>

                            <ListItemText

                                primary={`${medal(index)} ${candidate.candidate}`}

                                secondary={candidate.job}

                            />

                            <Stack
                                sx={{
                                    width: 140
                                }}
                                spacing={1}
                            >

                                <Chip

                                    label={`${candidate.match_score}%`}

                                    color="primary"

                                    size="small"

                                />

                                <LinearProgress

                                    variant="determinate"

                                    value={candidate.match_score}

                                    sx={{
                                        height: 8,
                                        borderRadius: 5
                                    }}

                                />

                            </Stack>

                        </ListItem>

                    ))

                }

            </List>

        </Paper>

    );

}