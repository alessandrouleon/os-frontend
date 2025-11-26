import GroupIcon from "@mui/icons-material/Group";
import SpaceDashboardIcon from "@mui/icons-material/SpaceDashboard";
import { Dashboards } from "../pages/dashboards/inde";
import { ServiceOrder } from "../pages/serviceOrder";
import { Users } from "../pages/users";


export const APP_PAGES = [
   {
    title: "Dashboards",
    route: "/dashBoard",
    icon: <SpaceDashboardIcon />,
    component: <Dashboards />,
    showMenu: true,
  },
   {
    title: "Ordens de Serviço",
    route: "/serviceOrders",
    icon: <SpaceDashboardIcon />,
    component: <ServiceOrder />,
    showMenu: true,
  },
  {
    title: "Usuários",
    route: "/users",
    icon: <GroupIcon />,
    component: <Users />,
    showMenu: true,
  },
  
];
