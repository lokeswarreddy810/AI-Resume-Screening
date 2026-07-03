import { useEffect, useState } from "react";

import {
    Alert,
    Box,
    Button,
    Card,
    CardContent,
    CircularProgress,
    Container,
    Stack,
    TextField,
    Typography
} from "@mui/material";

import { Link, useNavigate } from "react-router-dom";

import { useForm } from "react-hook-form";

import AuthService from "../services/authService";

import { LoginRequest } from "../types/auth";

import { useAuth } from "../../../contexts/AuthContext";

import AppSnackbar from "../../../components/common/AppSnackbar";

export default function Login() {

    const navigate = useNavigate();

    const { login } = useAuth();

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState("");

    const [snackbar, setSnackbar] = useState({

        open: false,

        message: "",

        severity: "success" as
            | "success"
            | "error"
            | "warning"
            | "info"

    });

    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm<LoginRequest>();


    useEffect(() => {

        const expired = sessionStorage.getItem(
            "sessionExpired"
        );

        if (expired) {

            setSnackbar({

                open: true,

                message: "Session expired. Please login again.",

                severity: "warning"

            });

            sessionStorage.removeItem(
                "sessionExpired"
            );

        }

    }, []);

    const onSubmit = async (
        data: LoginRequest
    ) => {

        try {

            setLoading(true);

            setError("");

            const response = await AuthService.login(data);

            login(
                response.access_token,
                response.user
            );

            navigate("/");

        }

        catch (err: any) {

            setError(

                err?.response?.data?.detail ||

                "Invalid email or password."

            );

        }

        finally {

            setLoading(false);

        }

    };

    return (

        <>

            <Container
                maxWidth="sm"
                sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    minHeight: "100vh"
                }}
            >

                <Card
                    sx={{
                        width: "100%",
                        borderRadius: 3
                    }}
                >

                    <CardContent
                        sx={{
                            p: 4
                        }}
                    >

                        <Typography
                            variant="h4"
                            align="center"
                            sx={{
                                fontWeight: 700
                            }}
                        >
                            AI Resume Screening
                        </Typography>

                        <Typography
                            align="center"
                            color="text.secondary"
                            sx={{
                                mt: 1,
                                mb: 4
                            }}
                        >
                            Login to continue
                        </Typography>

                        {

                            error &&

                            <Alert
                                severity="error"
                                sx={{
                                    mb: 2
                                }}
                            >

                                {error}

                            </Alert>

                        }

                        <Box
                            component="form"
                            onSubmit={handleSubmit(onSubmit)}
                        >

                            <Stack spacing={3}>

                                <TextField
                                    label="Email"
                                    fullWidth
                                    {...register("email", {
                                        required: "Email is required"
                                    })}
                                    error={!!errors.email}
                                    helperText={errors.email?.message}
                                />

                                <TextField
                                    label="Password"
                                    type="password"
                                    fullWidth
                                    {...register("password", {
                                        required: "Password is required"
                                    })}
                                    error={!!errors.password}
                                    helperText={errors.password?.message}
                                />

                                <Button
                                    variant="contained"
                                    type="submit"
                                    size="large"
                                    disabled={loading}
                                >

                                    {

                                        loading

                                            ?

                                            <CircularProgress
                                                size={24}
                                                color="inherit"
                                            />

                                            :

                                            "LOGIN"

                                    }

                                </Button>

                            </Stack>

                        </Box>

                        <Typography
                            align="center"
                            sx={{
                                mt: 3
                            }}
                        >

                            Don't have an account?{" "}

                            <Link to="/register">

                                Register

                            </Link>

                        </Typography>

                    </CardContent>

                </Card>

            </Container>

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

        </>

    );

}