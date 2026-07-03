import {
    AppBar,
    Toolbar,
    Box,
    Typography,
    IconButton,
    Avatar,
    Menu,
    MenuItem,
    Divider
} from "@mui/material";

import SmartToyRoundedIcon from "@mui/icons-material/SmartToyRounded";
import AccountCircleRoundedIcon from "@mui/icons-material/AccountCircleRounded";
import KeyboardArrowDownRoundedIcon from "@mui/icons-material/KeyboardArrowDownRounded";

import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { useAuth } from "../../contexts/AuthContext";

const drawerWidth = 260;
const navbarHeight = 72;

export default function Navbar() {

    const navigate = useNavigate();

    const { logout, user } = useAuth();

    const [anchorEl, setAnchorEl] =
        useState<null | HTMLElement>(null);

    const open = Boolean(anchorEl);

    function handleMenu(
        event: React.MouseEvent<HTMLElement>
    ) {

        setAnchorEl(event.currentTarget);

    }

    function handleClose() {

        setAnchorEl(null);

    }

    function handleLogout() {

        handleClose();

        logout();

        navigate("/login");

    }

    return (

        <AppBar
            position="fixed"
            elevation={0}
            color="inherit"
            sx={{
                width: `calc(100% - ${drawerWidth}px)`,
                ml: `${drawerWidth}px`,
                height: navbarHeight,
                justifyContent: "center",
                bgcolor: "#FFFFFF",
                borderBottom: "1px solid #E5E7EB",
                boxShadow: "0 2px 12px rgba(15,23,42,.06)",
                zIndex: (theme) => theme.zIndex.drawer + 1
            }}
        >

            <Toolbar
                sx={{
                    px: 4,
                    minHeight: `${navbarHeight}px !important`,
                    display: "flex",
                    justifyContent: "space-between"
                }}
            >

                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 2
                    }}
                >

                    <Avatar
                        sx={{
                            width: 56,
                            height: 56,
                            bgcolor: "#E8F1FE",
                            color: "#1976D2"
                        }}
                    >

                        <SmartToyRoundedIcon
                            sx={{
                                fontSize: 34
                            }}
                        />

                    </Avatar>

                    <Box>

                        <Typography
                            sx={{
                                fontSize: 18,
                                fontWeight: 700,
                                color: "#0F172A",
                                lineHeight: 1.2
                            }}
                        >

                            AI Resume Screening System

                        </Typography>

                        <Typography
                            sx={{
                                fontSize: 14,
                                color: "#64748B"
                            }}
                        >

                            AI Powered Recruitment Platform

                        </Typography>

                    </Box>

                </Box>

                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center"
                    }}
                >

                    <IconButton
                        onClick={handleMenu}
                        sx={{
                            borderRadius: 3,
                            px: 1
                        }}
                    >

                        <Avatar
                            sx={{
                                bgcolor: "#1976D2",
                                width: 42,
                                height: 42,
                                mr: 1
                            }}
                        >

                            {

                                user?.full_name

                                    ? user.full_name
                                        .charAt(0)
                                        .toUpperCase()

                                    : <AccountCircleRoundedIcon />

                            }

                        </Avatar>

                        <KeyboardArrowDownRoundedIcon
                            color="action"
                        />

                    </IconButton>

                </Box>

                <Menu
                    anchorEl={anchorEl}
                    open={open}
                    onClose={handleClose}
                    PaperProps={{
                        elevation: 3,
                        sx: {
                            mt: 1.5,
                            width: 260,
                            borderRadius: 3
                        }
                    }}
                >

                    <Box
                        sx={{
                            px: 2,
                            py: 2
                        }}
                    >

                        <Typography
                            fontWeight={700}
                        >

                            {user?.full_name}

                        </Typography>

                        <Typography
                            variant="body2"
                            color="text.secondary"
                        >

                            {user?.email}

                        </Typography>

                    </Box>

                    <Divider />

                    <MenuItem
                        onClick={() => {

                            handleClose();

                            navigate("/settings");

                        }}
                    >

                        My Profile

                    </MenuItem>

                    <MenuItem
                        onClick={handleLogout}
                    >

                        Logout

                    </MenuItem>

                </Menu>

            </Toolbar>

        </AppBar>

    );

}