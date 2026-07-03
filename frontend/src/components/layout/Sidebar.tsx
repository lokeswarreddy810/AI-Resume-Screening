import {
    Drawer,
    Toolbar,
    List,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Typography,
    Box,
    Divider,
    Button
} from "@mui/material";

import DashboardRoundedIcon from "@mui/icons-material/DashboardRounded";
import PersonRoundedIcon from "@mui/icons-material/PersonRounded";
import WorkRoundedIcon from "@mui/icons-material/WorkRounded";
import SmartToyRoundedIcon from "@mui/icons-material/SmartToyRounded";
import AssessmentRoundedIcon from "@mui/icons-material/AssessmentRounded";
import AnalyticsRoundedIcon from "@mui/icons-material/AnalyticsRounded";
import SettingsRoundedIcon from "@mui/icons-material/SettingsRounded";
import LogoutRoundedIcon from "@mui/icons-material/LogoutRounded";

import {
    Link,
    useLocation,
    useNavigate
} from "react-router-dom";

import { useAuth } from "../../contexts/AuthContext";

const drawerWidth = 260;

const menuItems = [

    {
        text: "Dashboard",
        icon: <DashboardRoundedIcon />,
        path: "/"
    },

    {
        text: "Candidates",
        icon: <PersonRoundedIcon />,
        path: "/candidates"
    },

    {
        text: "Jobs",
        icon: <WorkRoundedIcon />,
        path: "/jobs"
    },

    {
        text: "AI Screening",
        icon: <SmartToyRoundedIcon />,
        path: "/ai-screening"
    },

    {
        text: "Evaluation History",
        icon: <AssessmentRoundedIcon />,
        path: "/evaluations"
    },

    {
        text: "Analytics",
        icon: <AnalyticsRoundedIcon />,
        path: "/analytics"
    },

    {
        text: "Settings",
        icon: <SettingsRoundedIcon />,
        path: "/settings"
    }

];

export default function Sidebar() {

    const location = useLocation();

    const navigate = useNavigate();

    const { logout } = useAuth();

    function handleLogout() {

        logout();

        navigate("/login");

    }

    return (

        <Drawer

            variant="permanent"

            sx={{

                width: drawerWidth,

                flexShrink: 0,

                "& .MuiDrawer-paper": {

                    width: drawerWidth,

                    borderRight: "1px solid #E5E7EB",

                    boxSizing: "border-box",

                    display: "flex",

                    flexDirection: "column",

                    overflow: "hidden",

                    bgcolor: "#FFFFFF"

                }

            }}

        >

            <Toolbar>

                <Box>

                    <Typography

                        variant="h4"

                        fontWeight={800}

                        color="primary"

                    >

                        AI Resume

                    </Typography>

                    <Typography

                        color="text.secondary"

                    >

                        Screening System

                    </Typography>

                </Box>

            </Toolbar>

            <Divider />

            <Box
                sx={{
                    flexGrow: 1,
                    overflowY: "auto",
                    px: 2,
                    py: 2
                }}
            >

                <List disablePadding>

                    {

                        menuItems.map((item) => (

                            <ListItemButton

                                key={item.text}

                                component={Link}

                                to={item.path}

                                selected={

                                    location.pathname === item.path

                                }

                                sx={{

                                    borderRadius: 3,

                                    mb: 1,

                                    py: 1.5,

                                    transition: ".25s",

                                    "& .MuiListItemIcon-root": {

                                        minWidth: 42

                                    },

                                    "&.Mui-selected": {

                                        bgcolor: "#1976D2",

                                        color: "#FFFFFF",

                                        "& .MuiListItemIcon-root": {

                                            color: "#FFFFFF"

                                        }

                                    },

                                    "&:hover": {

                                        bgcolor: "#E3F2FD"

                                    }

                                }}

                            >

                                <ListItemIcon>

                                    {item.icon}

                                </ListItemIcon>

                                <ListItemText

                                    primary={item.text}

                                />

                            </ListItemButton>

                        ))

                    }

                </List>

            </Box>

            <Divider />

            <Box
                sx={{
                    p: 2
                }}
            >

                <Button

                    fullWidth

                    variant="contained"

                    color="error"

                    startIcon={<LogoutRoundedIcon />}

                    onClick={handleLogout}

                    sx={{

                        py: 1.3,

                        borderRadius: 3,

                        textTransform: "none",

                        fontWeight: 700

                    }}

                >

                    Logout

                </Button>

            </Box>

            <Divider />

            <Box
                sx={{
                    py: 2
                }}
            >

                <Typography

                    align="center"

                    variant="body2"

                    color="text.secondary"

                >

                    AI Resume Screening

                </Typography>

                <Typography

                    align="center"

                    variant="caption"

                    color="text.secondary"

                >

                    Version 1.0.0

                </Typography>

            </Box>

        </Drawer>

    );

}