/* eslint-disable react/prop-types */
import classes from "./SideNavbar.module.css";

import USERIMG from "../../assets/images/user.png";
import { useNavigate } from "react-router-dom";

import {
    MdDashboard,
    MdPeople,
    MdAccountBox,
    MdList,
    MdLogout,
    MdVolunteerActivism,
} from "react-icons/md";

const SideNavbar = ({ showNavbar, setIsAccountOpen }) => {
    const navigate = useNavigate();

    if (!showNavbar) {
        return null;
    }

    function logOut() {
        navigate("/");
    }

    const openAccountsSection = () => {
        setIsAccountOpen(true);
    };

    const menuItems = [
        {
            label: "Dashboard",
            icon: <MdDashboard />,
            onClick: () => {},
        },
        {
            label: "Donations",
            icon: <MdVolunteerActivism />,
            onClick: () => {},
        },
        {
            label: "Stock",
            icon: <MdList />,
            onClick: () => {},
        },
        {
            label: "Volunteers",
            icon: <MdPeople />,
            onClick: () => {},
        },
        {
            label: "Account",
            icon: <MdAccountBox />,
            onClick: openAccountsSection,
        },
    ];

    return (
        <aside className={classes.sideNavbar}>
            <div className={classes.profileSection}>
                <div className={classes.avatarWrapper}>
                    <img src={USERIMG} alt="user" className={classes.userImg} />
                </div>

                <div className={classes.profileText}>
                    <h3>NourishNet</h3>
                    <p>Dashboard Panel</p>
                </div>
            </div>

            <nav className={classes.navMenu}>
                {menuItems.map((item) => (
                    <button
                        key={item.label}
                        className={classes.navItem}
                        onClick={item.onClick}
                    >
                        <span className={classes.navIcon}>{item.icon}</span>
                        <span>{item.label}</span>
                    </button>
                ))}
            </nav>

            <div className={classes.bottomSection}>
                <button className={classes.logoutBtn} onClick={logOut}>
                    <MdLogout className={classes.logoutIcon} />
                    <span>Logout</span>
                </button>
            </div>
        </aside>
    );
};

export default SideNavbar;