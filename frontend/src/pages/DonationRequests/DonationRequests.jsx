import classes from "./DonationRequests.module.css";

import { useEffect, useState } from "react";
import TopNavbar from "../TopNavbar/TopNavbar";
import SideNavbar from "../SideNavbar/SideNavbar";
import axios from "axios";
import { useParams } from "react-router-dom";

import { FaCirclePlus } from "react-icons/fa6";
import Time from "../../Time";

import { MdOutlineClose } from "react-icons/md";
import AccountDetails from "../AvailableRestaurants/AccountDetails/AccountDetails.jsx";

const DonationRequests = () => {
    const [displayIndex, setDisplayIndex] = useState(null);
    const [newDonation, setNewDonation] = useState(false);

    const [restaurantData, setRestaurantData] = useState([]);
    const [foodBankData, setFoodBankData] = useState([]);
    const [donationHistory, setDonationHistory] = useState([]);

    const [currUser, setCurrUser] = useState(null);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const [isAccountOpen, setIsAccountOpen] = useState(false);

    const params = useParams();

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                setError(null);

                const restaurantRes = await axios.get(
                    "http://localhost:8000/restaurant/get"
                );

                const foodBankRes = await axios.get(
                    "http://localhost:8000/foodBank/get"
                );

                const donationRes = await axios.get(
                    "http://localhost:8000/foodItem/get"
                );

                setRestaurantData(restaurantRes.data);
                setFoodBankData(foodBankRes.data);

                const user = restaurantRes.data.find(
                    (restaurant) => restaurant.id == params.profileId
                );

                if (user) {
                    setCurrUser(user);

                    const history = donationRes.data.filter(
                        (foodItem) => foodItem.restaurantId === user.id
                    );

                    setDonationHistory(history);
                }
            } catch (error) {
                console.error("Unable to fetch dashboard data:", error);
                setError(error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [params.profileId]);

    const displayInformation = (index) => {
        setDisplayIndex(displayIndex === index ? null : index);
    };

    const makeNewDonation = () => {
        setNewDonation((prev) => !prev);
    };

    const refreshDonationHistory = async (restaurantId) => {
        const donationRes = await axios.get("http://localhost:8000/foodItem/get");

        const history = donationRes.data.filter(
            (foodItem) => foodItem.restaurantId === restaurantId
        );

        setDonationHistory(history);
    };

    const handleFoodCreate = async (event) => {
        event.preventDefault();

        if (!currUser) {
            return;
        }

        setIsSubmitting(true);
        setError(null);

        try {
            const formattedDate = new Date(event.target.expiryDate.value)
                .toISOString()
                .split("T")[0];

            const quantity = Number(event.target.quantity.value);

            const donationData = {
                itemName: event.target.itemName.value,
                quantity,
                expiryDate: formattedDate,
                price: Number(event.target.price.value),
                restaurantId: currUser.id,
                restaurant: currUser.restaurantName,
            };

            const updatedFoodItems =
                currUser.foodItems === "place" || !currUser.foodItems
                    ? donationData.itemName
                    : `${currUser.foodItems}, ${donationData.itemName}`;

            const updatedUser = {
                ...currUser,
                currentWaste: Number(currUser.currentWaste || 0) + quantity,
                foodItems: updatedFoodItems,
            };

            await axios.put("http://localhost:8000/restaurant/update", updatedUser);

            await axios.post("http://localhost:8000/foodItem/create", donationData, {
                headers: {
                    "Content-Type": "application/json",
                },
            });

            setCurrUser(updatedUser);
            await refreshDonationHistory(currUser.id);

            setNewDonation(false);
        } catch (error) {
            console.error(
                "Unable to create listing:",
                error.response?.data || error.message
            );
            setError(error);
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleFoodDelete = async (event, id) => {
        event.preventDefault();
        event.stopPropagation();

        if (!currUser) {
            return;
        }

        try {
            const itemToDelete = donationHistory.find(
                (foodItem) => foodItem.id === id
            );

            if (!itemToDelete) {
                return;
            }

            await axios.delete(`http://localhost:8000/foodItem/delete/${id}`);

            const updatedUser = {
                ...currUser,
                currentWaste:
                    Number(currUser.currentWaste || 0) -
                    Number(itemToDelete.quantity || 0),
            };

            await axios.put("http://localhost:8000/restaurant/update", updatedUser);

            setCurrUser(updatedUser);
            await refreshDonationHistory(currUser.id);
        } catch (error) {
            console.error("Error deleting item:", error);
            setError(error);
        }
    };

    const closeAccount = () => {
        setIsAccountOpen(false);
    };

    if (loading) {
        return (
            <div className={classes.availableRestaurants}>
                <TopNavbar showNavbar={true} />
                <SideNavbar
                    showNavbar={true}
                    setIsAccountOpen={setIsAccountOpen}
                />

                <main className={classes.main}>
                    <div className={classes.cards}>
                        <div className={classes.card}>
                            <h1>Loading dashboard...</h1>
                        </div>
                    </div>
                </main>
            </div>
        );
    }

    return (
        <div className={classes.availableRestaurants}>
            <TopNavbar
                showNavbar={true}
                userName={
                    currUser?.restaurantName
                        ? `Username: ${currUser.restaurantName}`
                        : "Restaurant"
                }
                location={
                    currUser?.area
                        ? `Location: ${currUser.area}`
                        : "Location unavailable"
                }
            />

            <SideNavbar
                showNavbar={true}
                setIsAccountOpen={setIsAccountOpen}
            />

            {newDonation && currUser && (
                <div className={classes.newDonation2}>
                    <div className={classes.newDonationDiv}>
                        <div className={classes.closeIcon}>
                            <MdOutlineClose
                                onClick={makeNewDonation}
                                className={classes.closeIconImg}
                                size={30}
                            />
                        </div>

                        <form onSubmit={handleFoodCreate}>
                            <input
                                type="text"
                                placeholder="Item Name"
                                name="itemName"
                                required
                            />

                            <input
                                type="number"
                                placeholder="Quantity in kg"
                                name="quantity"
                                min="1"
                                required
                            />

                            <input
                                type="date"
                                placeholder="Expiry Date"
                                name="expiryDate"
                                required
                            />

                            <input
                                type="number"
                                placeholder="Price"
                                name="price"
                                step="0.01"
                                min="0"
                                required
                            />

                            <div className={classes.wastage}>
                                <p>
                                    {`Your daily wastage = ${Number(
                                        currUser.predictedWaste || 0
                                    ).toFixed(2)} kg`}
                                </p>

                                <p>
                                    {`Today's Donations = ${Number(
                                        currUser.currentWaste || 0
                                    ).toFixed(2)} kg`}
                                </p>

                                <p>
                                    {`Remaining = ${(
                                        Number(currUser.predictedWaste || 0) -
                                        Number(currUser.currentWaste || 0)
                                    ).toFixed(2)} kg`}
                                </p>
                            </div>

                            <button type="submit" disabled={isSubmitting}>
                                {isSubmitting ? "Submitting..." : "Submit List"}
                            </button>
                        </form>
                    </div>
                </div>
            )}

            <main className={classes.main}>
                <div className={classes.cards}>
                    <div className={classes.card}>
                        <div
                            className={classes.newDonation}
                            onClick={makeNewDonation}
                        >
                            <FaCirclePlus size={30} />
                            <p>Make a new donation</p>
                        </div>
                    </div>

                    <div className={classes.card}>
                        <div className={classes.cardTop}>
                            <h1>Food Bank Requests</h1>
                            <p>Requests near you within 7 km</p>
                        </div>

                        <div className={classes.cardBottom}>
                            <Time className={classes.time} />

                            {foodBankData && foodBankData.length > 0 ? (
                                foodBankData.map((request) => (
                                    <div
                                        key={request.id}
                                        className={classes.container}
                                    >
                                        <div className={classes.containerDiv}>
                                            <h1>{request.bankName}</h1>
                                            <p>
                                                {`${request.area} | Quantity Required: ${Math.floor(
                                                    Math.random() * 150 + 1
                                                )} kg`}
                                            </p>
                                        </div>

                                        <button type="button">
                                            Assign To Me
                                        </button>
                                    </div>
                                ))
                            ) : (
                                <p>No food bank requests available.</p>
                            )}
                        </div>
                    </div>

                    <div className={classes.card}>
                        <div className={classes.cardTop}>
                            <h1>Donation History</h1>
                            <p>
                                <Time />
                            </p>
                        </div>

                        <div className={classes.cardBottom}>
                            {donationHistory && donationHistory.length > 0 ? (
                                donationHistory.map((request, index) => (
                                    <div
                                        key={request.id}
                                        className={classes.container}
                                        onClick={() => displayInformation(index)}
                                    >
                                        <div className={classes.containerDiv}>
                                            <h1>{`Donation: #${request.id}`}</h1>
                                            <p>{`Name: ${request.itemName}`}</p>
                                            <p>{`Quantity: ${request.quantity} kg`}</p>
                                            <p>{`Price: ₹${request.price}`}</p>
                                            <p>{`Expiry Date: ${request.expiryDate}`}</p>

                                            {displayIndex === index && (
                                                <p>
                                                    This donation is currently listed
                                                    for nearby food banks.
                                                </p>
                                            )}
                                        </div>

                                        <button
                                            type="button"
                                            className={classes.button}
                                            onClick={(event) =>
                                                handleFoodDelete(event, request.id)
                                            }
                                        >
                                            Delete
                                        </button>
                                    </div>
                                ))
                            ) : (
                                <h1>No donation history available.</h1>
                            )}
                        </div>
                    </div>
                </div>

                {error && (
                    <p style={{ color: "#fecaca", marginTop: "1rem" }}>
                        Something went wrong. Please check the console or backend
                        server.
                    </p>
                )}

                {isAccountOpen && (
                    <div className={classes.modal}>
                        <div className={classes.modalContent}>
                            <AccountDetails
                                closeDetails={closeAccount}
                                user={currUser}
                                setUser={setCurrUser}
                            />

                            <button
                                type="button"
                                onClick={closeAccount}
                                className={classes.closeButton}
                            >
                                Close Modal
                            </button>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
};

export default DonationRequests;