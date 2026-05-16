/* eslint-disable react/prop-types */
import classes from "./RestaurantDetails.module.css";

import RESTAURANT_IMG from "../../../assets/images/restaurant/restaurant.png";

import { GiMeal, GiWeightScale, GiKnifeFork } from "react-icons/gi";
import { MdCo2, MdOutlineClose, MdLocationOn, MdAccessTime } from "react-icons/md";

const RestaurantDetails = ({ closeDetails, restaurant }) => {
    if (!restaurant) {
        return null;
    }

    const currentWaste = Number(restaurant.currentWaste || 0);
    const predictedWaste = Number(restaurant.predictedWaste || 0);

    const peopleFed = ((currentWaste * 1000) / 400).toFixed(0);
    const minEmission = (((currentWaste * 1000) / 400) * 0.5).toFixed(0);
    const maxEmission = (((currentWaste * 1000) / 400) * 2).toFixed(0);

    return (
        <div className={classes.details}>
            <div className={classes.card}>
                <div className={classes.top}>
                    <div className={classes.heading}>
                        <span className={classes.badge}>Available Donation</span>

                        <h1>{restaurant.restaurantName}</h1>

                        <div className={classes.metaRow}>
                            <span>
                                <MdLocationOn />
                                {restaurant.area}
                            </span>

                            <span>
                                <MdAccessTime />
                                Pickup by 12:30 PM
                            </span>
                        </div>
                    </div>

                    <div className={classes.topButtons}>
                        <button
                            type="button"
                            className={classes.closeBtn}
                            onClick={closeDetails}
                            aria-label="Close restaurant details"
                        >
                            <MdOutlineClose />
                        </button>

                        <button type="button" className={classes.volunteerBtn}>
                            Assign Volunteer
                        </button>
                    </div>
                </div>

                <div className={classes.bottom}>
                    <div className={classes.left}>
                        <div className={classes.imageWrapper}>
                            <img src={RESTAURANT_IMG} alt="restaurant" />
                        </div>

                        <div className={classes.foodInfo}>
                            <h2>Available Food</h2>
                            <p>{restaurant.foodItems || "Food items not specified"}</p>
                        </div>
                    </div>

                    <div className={classes.right}>
                        <div className={classes.statsGrid}>
                            <div className={classes.statCard}>
                                <span className={classes.iconBox}>
                                    <GiMeal />
                                </span>
                                <h3>Food Type</h3>
                                <p>Cooked</p>
                            </div>

                            <div className={classes.statCard}>
                                <span className={classes.iconBox}>
                                    <GiWeightScale />
                                </span>
                                <h3>Waste Status</h3>
                                <p>{currentWaste} / {predictedWaste} kg</p>
                            </div>

                            <div className={classes.statCard}>
                                <span className={classes.iconBox}>
                                    <GiKnifeFork />
                                </span>
                                <h3>Can Feed</h3>
                                <p>{peopleFed} people</p>
                            </div>

                            <div className={classes.statCard}>
                                <span className={classes.iconBox}>
                                    <MdCo2 />
                                </span>
                                <h3>CO₂ Saved</h3>
                                <p>{minEmission} to {maxEmission} kg</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className={classes.request}>
                    <button type="button">Request Donation</button>
                </div>
            </div>
        </div>
    );
};

export default RestaurantDetails;