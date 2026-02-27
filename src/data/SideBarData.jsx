import React from "react";
import HomeIcon from '@mui/icons-material/Home';
import PeopleIcon from '@mui/icons-material/People';
import ReceiptIcon from '@mui/icons-material/Receipt';
import SpaceDashboardIcon from '@mui/icons-material/SpaceDashboard';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';

export const SIDEBARDATA = [
    {
        title: "Dashboard",
        icon: <HomeIcon/>,
        link: "/dashboard"
    },
    {
        title: "Calendar",
        icon: <CalendarMonthIcon />,
        link: "/calendar"
    },
    {
        title: "Contacts",
        icon: <PeopleIcon />,
        link: "/contacts"
    },
    {
        title: "Invoices",
        icon: <ReceiptIcon />,
        link: "/invoices"
    }
]
