import {
    Box,
    Paper,
    Typography,
    TextField,
    Button,
    Stack,
    MenuItem,
    Alert,
    IconButton,
    InputAdornment,
    CircularProgress
} from "@mui/material";

import {
    Visibility,
    VisibilityOff,
    PersonAddAlt1Rounded
} from "@mui/icons-material";

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import AuthService from "../services/authService";

export default function Register() {

    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);

    const [showPassword, setShowPassword] = useState(false);

    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const [error, setError] = useState("");

    const [success, setSuccess] = useState("");

    const [form, setForm] = useState({

        full_name: "",

        email: "",

        password: "",

        confirm_password: "",

        role: "HR"

    });

    const handleChange = (

        e: React.ChangeEvent<HTMLInputElement>

    ) => {

        setForm({

            ...form,

            [e.target.name]: e.target.value

        });

    };

    const handleSubmit = async (

        e: React.FormEvent

    ) => {

        e.preventDefault();

        setError("");

        setSuccess("");

        if (

            !form.full_name ||

            !form.email ||

            !form.password ||

            !form.confirm_password

        ) {

            setError("Please fill all fields.");

            return;

        }

        if (form.password.length < 6) {

            setError("Password must contain at least 6 characters.");

            return;

        }

        if (

            form.password !==

            form.confirm_password

        ) {

            setError("Passwords do not match.");

            return;

        }

        try {

            setLoading(true);

            await AuthService.register({

                full_name: form.full_name,

                email: form.email,

                password: form.password,

                role: form.role

            });

            setSuccess(

                "Registration successful."

            );

            setTimeout(() => {

                navigate("/login");

            }, 1500);

        }

        catch (err: any) {

            setError(

                err?.response?.data?.detail ||

                "Registration failed."

            );

        }

        finally {

            setLoading(false);

        }

    };

    return (

        <Box

            sx={{

                minHeight: "100vh",

                display: "flex",

                alignItems: "center",

                justifyContent: "center",

                background:

                    "linear-gradient(135deg,#1976d2,#64b5f6)"

            }}

        >

            <Paper

                elevation={8}

                sx={{

                    width: 500,

                    borderRadius: 5,

                    p: 5

                }}

            >

                <Stack

                    alignItems="center"

                    spacing={2}

                >

                    <PersonAddAlt1Rounded

                        sx={{

                            fontSize: 55,

                            color: "primary.main"

                        }}

                    />

                    <Typography

                        variant="h4"

                        fontWeight={700}

                    >

                        Register

                    </Typography>

                    <Typography

                        color="text.secondary"

                    >

                        Create a new account

                    </Typography>

                </Stack>

                <Box

                    component="form"

                    mt={4}

                    onSubmit={handleSubmit}

                >

                    {error && (

                        <Alert

                            severity="error"

                            sx={{ mb: 2 }}

                        >

                            {error}

                        </Alert>

                    )}

                    {success && (

                        <Alert

                            severity="success"

                            sx={{ mb: 2 }}

                        >

                            {success}

                        </Alert>

                    )}

                    <Stack spacing={2}>

                        <TextField

                            fullWidth

                            label="Full Name"

                            name="full_name"

                            value={form.full_name}

                            onChange={handleChange}

                        />

                        <TextField

                            fullWidth

                            label="Email"

                            name="email"

                            value={form.email}

                            onChange={handleChange}

                        />

                        <TextField

                            select

                            fullWidth

                            label="Role"

                            name="role"

                            value={form.role}

                            onChange={handleChange}

                        >

                            <MenuItem value="HR">

                                HR

                            </MenuItem>

                            <MenuItem value="ADMIN">

                                ADMIN

                            </MenuItem>

                        </TextField>

                        <TextField

                            fullWidth

                            label="Password"

                            type={

                                showPassword

                                    ? "text"

                                    : "password"

                            }

                            name="password"

                            value={form.password}

                            onChange={handleChange}

                            InputProps={{

                                endAdornment: (

                                    <InputAdornment position="end">

                                        <IconButton

                                            onClick={() =>

                                                setShowPassword(

                                                    !showPassword

                                                )

                                            }

                                        >

                                            {showPassword ?

                                                <VisibilityOff /> :

                                                <Visibility />

                                            }

                                        </IconButton>

                                    </InputAdornment>

                                )

                            }}

                        />

                        <TextField

                            fullWidth

                            label="Confirm Password"

                            type={

                                showConfirmPassword

                                    ? "text"

                                    : "password"

                            }

                            name="confirm_password"

                            value={

                                form.confirm_password

                            }

                            onChange={handleChange}

                            InputProps={{

                                endAdornment: (

                                    <InputAdornment position="end">

                                        <IconButton

                                            onClick={() =>

                                                setShowConfirmPassword(

                                                    !showConfirmPassword

                                                )

                                            }

                                        >

                                            {

                                                showConfirmPassword ?

                                                    <VisibilityOff /> :

                                                    <Visibility />

                                            }

                                        </IconButton>

                                    </InputAdornment>

                                )

                            }}

                        />

                        <Button

                            type="submit"

                            variant="contained"

                            size="large"

                            disabled={loading}

                        >

                            {

                                loading ?

                                    <CircularProgress

                                        size={24}

                                        color="inherit"

                                    /> :

                                    "Register"

                            }

                        </Button>

                        <Typography

                            textAlign="center"

                        >

                            Already have an account?{" "}

                            <Link to="/login">

                                Login

                            </Link>

                        </Typography>

                    </Stack>

                </Box>

            </Paper>

        </Box>

    );

}