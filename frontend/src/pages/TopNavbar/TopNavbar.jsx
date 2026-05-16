/* eslint-disable react/prop-types */
import { useNavigate } from "react-router-dom";
import classes from "./TopNavbar.module.css";
import LOGO from "../../assets/4.png";

export default function TopNavbar({ showNavbar, userName, location }) {
    const navigate = useNavigate();

    if (!showNavbar) {
        return null;
    }

    return (
        <header className={classes.topNavbar}>
            <div className={classes.navContent}>
                <div
                    className={classes.brand}
                    onClick={() => navigate("/")}
                >
                    <img src={LOGO} alt="NourishNet logo" className={classes.logo} />

                    <div className={classes.brandText}>
                        <span>NourishNet</span>
                        <small>Food Redistribution</small>
                    </div>
                </div>

                <nav className={classes.navLinks}>
                    <button onClick={() => navigate("/")}>Home</button>
                    <button onClick={() => navigate("/prediction")}>AI Prediction</button>
                    <button>About Us</button>
                    <button>Contact Us</button>
                </nav>

                {(userName || location) && (
                    <div className={classes.userInfo}>
                        {userName && <span className={classes.userName}>{userName}</span>}
                        {location && <span className={classes.location}>📍 {location}</span>}
                    </div>
                )}
            </div>
        </header>
    );
}