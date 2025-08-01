
import Index from "views/Index.js";
import Profile from "views/examples/Profile.js";
import Maps from "views/examples/Maps.js";
import Register from "views/examples/Register.js";
import Login from "views/examples/Login.js";
import Tables from "views/examples/Tables.js";
import StatementTables from "views/examples/Statement";
import Icons from "views/examples/Icons.js";
import MomotoWalletTransact from "views/examples/MomotoWalletTransact.js";
import WallettoMomoTransact from "views/examples/WallettoMomoTransact.js";
import WallettoBankTransact from "views/examples/WallettoBankTransact.js";
import BranchesTables from "views/examples/FuelReques";
import BanktoWalletTransact from "views/examples/BanktoWallet";
var routes = [
  {
    path: "/index",
    name: "Dashboard",
    icon: "ni ni-tv-2",
    component: <Index />,
    layout: "/admin",
  },
  {
    path: "/icons",
    name: "Icons",
    icon: "ni ni-planet",
    component: <Icons />,
    layout: "/admin",
  },
  {
    path: "/MomotoWalletTransact",
    name: "Momo To Wallet",
    icon: "ni ni-money-coins",
    component: <MomotoWalletTransact />,
    layout: "/admin",
  },
  {
    path: "/WallettoMomoTransact",
    name: "Wallet To Mo5mo",
    icon: "ni ni-send",
    component: <WallettoMomoTransact />,
    layout: "/admin",
  },
  {
    path: "/StatementTables",
    name: "Wallet To Momo",
    icon: "ni ni-send",
    component: <StatementTables />,
    layout: "/admin",
  },
  {
    path: "/WallettoBankTransact",
    name: "Wallet To Bank",
    icon: "ni ni-credit-card",
    component: <WallettoBankTransact />,
    layout: "/admin",
  },
  {
    path: "/BanktoWalletTransact",
    name: "Bank To Wallet",
    icon: "ni ni-credit-card",
    component: <BanktoWalletTransact />,
    layout: "/admin",
  },
  {
    path: "/maps",
    name: "Bank To Wallet",
    icon: "ni ni-pin-3 text-orange",
    component: <Maps />,
    layout: "/admin",
  },
  {
    path: "/user-profile",
    name: "User Profile",
    icon: "ni ni-circle-08",
    component: <Profile />,
    layout: "/admin",
  },{
    path: "/branchesTable",
    name: "Branches",
    icon: "ni ni-circle-08",
    component: <BranchesTables />,
    layout: "/admin",
  },
  {
    path: "/tables",
    name: "Tables",
    icon: "ni ni-bullet-list-67 text-red",
    component: <Tables />,
    layout: "/admin",
  },
  {
    path: "/login",
    name: "Login",
    icon: "ni ni-key-25 text-info",
    component: <Login />,
    layout: "/auth",
  },
  {
    path: "/register",
    name: "Register",
    icon: "ni ni-circle-08 text-pink",
    component: <Register />,
    layout: "/auth",
  },
];
export default routes;
