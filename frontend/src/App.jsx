import { useNavigate } from "react-router-dom";
import classes from "./App.module.css";

import TopNavbar from "./pages/TopNavbar/TopNavbar";

function App() {
    const navigate = useNavigate();

    const actions = [
        {
            title: "Food Bank",
            subtitle: "Receive and manage surplus food donations",
            buttonText: "Join as Food Bank",
            emoji: "🏥",
            onClick: () =>
                navigate("/signup", {
                    state: { userType: "foodBank" },
                }),
        },
        {
            title: "Restaurant",
            subtitle: "Donate extra food and track redistribution",
            buttonText: "Join as Restaurant",
            emoji: "🍽️",
            onClick: () =>
                navigate("/signup", {
                    state: { userType: "restaurant" },
                }),
        },
        {
            title: "AI Prediction",
            subtitle: "Predict food wastage using machine learning",
            buttonText: "Try Prediction",
            emoji: "🤖",
            onClick: () => navigate("/prediction"),
        },
    ];

    return (
        <div className={classes.landingPage}>
            <TopNavbar showNavbar={true} />

            <div className={classes.backgroundGlowOne}></div>
            <div className={classes.backgroundGlowTwo}></div>

            <section className={classes.hero}>
                <div className={classes.left}>
                    <div className={classes.badge}>
                        <span>🌱</span>
                        Smart Food Redistribution Platform
                    </div>

                    <h1>
                        Reduce Food Waste. <br />
                        <span>Feed More People.</span>
                    </h1>

                    <p className={classes.description}>
                        NourishNet connects restaurants, event hosts, and food banks to
                        redirect surplus food to people who need it most.
                    </p>

                    <div className={classes.stats}>
                        <div>
                            <h3>AI</h3>
                            <p>Waste Prediction</p>
                        </div>
                        <div>
                            <h3>Live</h3>
                            <p>Donation Tracking</p>
                        </div>
                        <div>
                            <h3>NGO</h3>
                            <p>Food Bank Network</p>
                        </div>
                    </div>

                    <div className={classes.btnContainer}>
                        {actions.map((action) => (
                            <button
                                key={action.title}
                                className={classes.actionBtn}
                                onClick={action.onClick}
                            >
                                <span className={classes.btnIcon}>{action.emoji}</span>
                                <span>
                                    <strong>{action.buttonText}</strong>
                                    <small>{action.subtitle}</small>
                                </span>
                            </button>
                        ))}
                    </div>
                </div>

                <div className={classes.right}>
                    <div className={classes.imageCard}>
                        <div className={classes.imageOverlay}></div>

                        <div className={classes.floatingCardTop}>
                            <span>🍱</span>
                            <div>
                                <strong>Surplus Food Found</strong>
                                <p>24 kg ready for donation</p>
                            </div>
                        </div>

                        <div className={classes.floatingCardBottom}>
                            <span>🚚</span>
                            <div>
                                <strong>Pickup Assigned</strong>
                                <p>Nearest food bank notified</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default App;