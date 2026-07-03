import {
    Card,
    CardContent,
    Typography,
    Avatar,
    Stack,
    Box,
    Skeleton
} from "@mui/material";

import TrendingUpRoundedIcon from "@mui/icons-material/TrendingUpRounded";

import { ReactNode } from "react";

interface StatCardProps {

    title: string;

    value: number | string;

    icon: ReactNode;

    color: string;

    loading?: boolean;

    change?: string;

}

export default function StatCard({

    title,

    value,

    icon,

    color,

    loading = false,

    change = "+12%"

}: StatCardProps) {

    return (

        <Card
            elevation={0}
            sx={{
                borderRadius: 4,
                border: "1px solid #E5E7EB",
                borderTop: `5px solid ${color}`,
                background: "#fff",
                overflow: "hidden",
                transition: "all .35s ease",
                cursor: "pointer",

                "&:hover": {

                    transform: "translateY(-8px)",

                    boxShadow: "0 20px 40px rgba(0,0,0,.12)"

                }

            }}
        >

            <CardContent
                sx={{
                    p: 3
                }}
            >

                <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="flex-start"
                >

                    <Box>

                        <Typography
                            color="text.secondary"
                            fontWeight={600}
                            fontSize={15}
                        >

                            {title}

                        </Typography>

                        {

                            loading

                            ?

                            <Skeleton
                                width={90}
                                height={45}
                            />

                            :

                            <Typography
                                variant="h4"
                                fontWeight={800}
                                mt={1}
                            >

                                {value}

                            </Typography>

                        }

                    </Box>

                    {

                        loading

                        ?

                        <Skeleton
                            variant="circular"
                            width={62}
                            height={62}
                        />

                        :

                        <Avatar
                            sx={{

                                width: 62,

                                height: 62,

                                bgcolor: `${color}20`,

                                color: color,

                                boxShadow:
                                    `0 10px 25px ${color}40`

                            }}
                        >

                            {icon}

                        </Avatar>

                    }

                </Stack>

                {

                    !loading &&

                    <Stack
                        direction="row"
                        spacing={1}
                        mt={4}
                        alignItems="center"
                    >

                        <TrendingUpRoundedIcon
                            sx={{
                                color: "#2E7D32",
                                fontSize: 18
                            }}
                        />

                        <Typography
                            color="#2E7D32"
                            fontWeight={700}
                        >

                            {change}

                        </Typography>

                        <Typography
                            color="text.secondary"
                            fontSize={13}
                        >

                            compared to last month

                        </Typography>

                    </Stack>

                }

            </CardContent>

        </Card>

    );

}