import {
    Paper,
    Typography,
    Stack,
    Divider,
    TextField,
    Button,
    CircularProgress
} from "@mui/material";

import LockRoundedIcon from "@mui/icons-material/LockRounded";

import { useState } from "react";

import authService from "../../auth/services/authService";
import AppSnackbar from "../../../components/common/AppSnackbar";

export default function ChangePassword() {

    const [currentPassword, setCurrentPassword] =
        useState("");

    const [newPassword, setNewPassword] =
        useState("");

    const [confirmPassword, setConfirmPassword] =
        useState("");

    const [loading, setLoading] =
        useState(false);

    const [snackbar, setSnackbar] =
        useState({

            open: false,

            message: "",

            severity: "success" as
                | "success"
                | "error"
                | "warning"
                | "info"

        });

    async function handleSubmit() {

        if (
            currentPassword.trim() === "" ||
            newPassword.trim() === "" ||
            confirmPassword.trim() === ""
        ) {

            setSnackbar({

                open: true,

                message: "Please fill all fields.",

                severity: "warning"

            });

            return;

        }

        if (newPassword !== confirmPassword) {

            setSnackbar({

                open: true,

                message: "Passwords do not match.",

                severity: "error"

            });

            return;

        }

        try {

            setLoading(true);

            await authService.changePassword(

                currentPassword,

                newPassword

            );

            setSnackbar({

                open: true,

                message: "Password changed successfully.",

                severity: "success"

            });

            setCurrentPassword("");

            setNewPassword("");

            setConfirmPassword("");

        }

        catch (error: any) {

            console.error(error);

            setSnackbar({

                open: true,

                message:

                    error?.response?.data?.detail ||

                    "Unable to change password.",

                severity: "error"

            });

        }

        finally {

            setLoading(false);

        }

    }

    return (

        <>

            <Paper
                sx={{
                    p: 4,
                    borderRadius: 4
                }}
            >

                <Stack
                    direction="row"
                    spacing={2}
                    alignItems="center"
                    mb={3}
                >

                    <LockRoundedIcon color="primary" />

                    <Typography
                        variant="h5"
                        fontWeight={700}
                    >

                        Change Password

                    </Typography>

                </Stack>

                <Divider sx={{ mb: 3 }} />

                <Stack spacing={3}>

                    <TextField

                        type="password"

                        label="Current Password"

                        value={currentPassword}

                        onChange={(e) =>

                            setCurrentPassword(

                                e.target.value

                            )

                        }

                        fullWidth

                    />

                    <TextField

                        type="password"

                        label="New Password"

                        value={newPassword}

                        onChange={(e) =>

                            setNewPassword(

                                e.target.value

                            )

                        }

                        fullWidth

                    />

                    <TextField

                        type="password"

                        label="Confirm Password"

                        value={confirmPassword}

                        onChange={(e) =>

                            setConfirmPassword(

                                e.target.value

                            )

                        }

                        fullWidth

                    />

                    <Button

                        variant="contained"

                        disabled={loading}

                        onClick={handleSubmit}

                        startIcon={

                            loading

                                ?

                                <CircularProgress
                                    size={20}
                                    color="inherit"
                                />

                                :

                                <LockRoundedIcon />

                        }

                    >

                        {

                            loading

                                ?

                                "Updating..."

                                :

                                "Change Password"

                        }

                    </Button>

                </Stack>

            </Paper>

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