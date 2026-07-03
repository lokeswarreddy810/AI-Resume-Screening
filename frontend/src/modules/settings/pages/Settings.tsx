import {
    Box,
    Typography,
    CircularProgress
} from "@mui/material";

import { useEffect, useState } from "react";

import ProfileCard from "../components/ProfileCard";
import ChangePassword from "../components/ChangePassword";
import AboutCard from "../components/AboutCard";

import { UserProfile } from "../types/settings";

import authService from "../../auth/services/authService";

export default function Settings() {

    const [profile, setProfile] =
        useState<UserProfile | null>(null);

    const [loading, setLoading] =
        useState(true);

    useEffect(() => {

        loadProfile();

    }, []);

    async function loadProfile() {

        try {

            const user =
                await authService.getCurrentUser();

            setProfile({

                id: user.id,

                full_name: user.full_name,

                email: user.email,

                role: user.role

            });

        }

        catch (error) {

            console.error(
                "Unable to load profile:",
                error
            );

        }

        finally {

            setLoading(false);

        }

    }

    if (loading) {

        return (

            <Box
                display="flex"
                justifyContent="center"
                alignItems="center"
                height="60vh"
            >

                <CircularProgress />

            </Box>

        );

    }

    return (

        <Box
            sx={{
                width: "100%",
                py: 3
            }}
        >

            <Typography
                variant="h4"
                fontWeight={700}
                mb={1}
            >

                Settings

            </Typography>

            <Typography
                color="text.secondary"
                mb={4}
            >

                Manage your account settings

            </Typography>

            <Box
                sx={{
                    display: "grid",
                    gridTemplateColumns: {
                        xs: "1fr",
                        md: "1fr 1fr"
                    },
                    gap: 3
                }}
            >

                {

                    profile &&

                    <ProfileCard
                        profile={profile}
                    />

                }

                <ChangePassword />

                <Box
                    sx={{
                        gridColumn: {
                            xs: "span 1",
                            md: "span 2"
                        }
                    }}
                >

                    <AboutCard />

                </Box>

            </Box>

        </Box>

    );

}