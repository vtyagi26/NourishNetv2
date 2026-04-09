import classes from "./AccountDetails.module.css";
import { useState } from "react";
import axios from "axios";
import { MdOutlineClose } from "react-icons/md";

const AccountDetails = ({ closeDetails, user, setUser }) => {
    const [localuser, setLocalUser] = useState(user);
    const [wastage, setWastage] = useState(null);

    const formHandler = async (event) => {
        event.preventDefault();
        
        // Map the 27 features required by your ML model
        const mlInput = {
            numberOfGuests: parseFloat(event.target[1].value),
            quantityOfFood: parseFloat(event.target[2].value),
            typeOfFoodBakedGoods: event.target[3].value === "baked" ? 1 : 0,
            typeOfFoodDairyProducts: event.target[3].value === "dairy" ? 1 : 0,
            typeOfFoodFruits: event.target[3].value === "fruits" ? 1 : 0,
            typeOfFoodMeat: event.target[3].value === "meat" ? 1 : 0,
            typeOfFoodVegetables: event.target[3].value === "vegetable" ? 1 : 0,
            eventTypeBirthday: event.target[4].value === "occasional" ? 1 : 0,
            eventTypeCorporate: event.target[4].value === "corporate" ? 1 : 0,
            eventTypeSocialGathering: event.target[4].value === "social" ? 1 : 0,
            eventTypeWedding: event.target[4].value === "wedding" ? 1 : 0,
            storageConditionsRefrigerated: event.target[5].value === "refrigerated" ? 1 : 0,
            storageConditionsRoomTemperature: event.target[5].value === "room-temp" ? 1 : 0,
            purchaseHistoryOccasional: event.target[6].value === "occasional" ? 1 : 0,
            purchaseHistoryRegular: event.target[6].value === "regular" ? 1 : 0,
            seasonalityAllSeasons: event.target[7].value === "all" ? 1 : 0,
            seasonalitySummer: event.target[7].value === "summer" ? 1 : 0,
            seasonalityWinter: event.target[7].value === "winter" ? 1 : 0,
            preparationMethodBuffet: event.target[8].value === "buffet" ? 1 : 0,
            preparationMethodFingerFood: event.target[8].value === "finger" ? 1 : 0,
            preparationMethodSitDownDinner: event.target[8].value === "sit-down" ? 1 : 0,
            geographicalLocationRural: event.target[9].value === "rural" ? 1 : 0,
            geographicalLocationSubUrban: event.target[9].value === "sub-urban" ? 1 : 0,
            geographicalLocationUrban: event.target[9].value === "urban" ? 1 : 0,
            pricingHigh: event.target[10].value === "high" ? 1 : 0,
            pricingLow: event.target[10].value === "low" ? 1 : 0,
            pricingModerate: event.target[10].value === "moderate" ? 1 : 0,
        };

        try {
            const res = await axios.post("http://localhost:8000/predict/", mlInput);
            const predictedValue = res.data.prediction.toFixed(3);

            const updatedUser = { ...user, predictedWaste: predictedValue };
            
            // Sync with database
            await axios.put("http://localhost:8000/restaurant/update", updatedUser);
            
            // Sync local state
            setWastage(res.data);
            setUser(updatedUser);
            setLocalUser(updatedUser);
        } catch (err) {
            console.error("Prediction Update Failed:", err);
        }
    };

    return (
        <div className={classes.details}>
            <div className={classes.card}>
                <div className={classes.top}>
                    <div className={classes.heading}>
                        <h1>{user.bankName || user.restaurantName}</h1>
                        <p>{user.email}</p>
                        <p>Expected Waste: {localuser.predictedWaste} kg</p>
                    </div>
                    <MdOutlineClose size={30} onClick={closeDetails} className={classes.closeIcon} />
                </div>
                <div className={classes.bottom}>
                    <form className={classes.form} onSubmit={formHandler}>
                        <h3>Update Prediction Data</h3>
                        <input type="text" placeholder="Address" defaultValue={user.area} required />
                        <input type="number" placeholder="Guests" required />
                        <input type="number" step="0.1" placeholder="Food Quantity/Guest" required />
                        <select required><option value="meat">Meat</option><option value="vegetable">Vegetable</option></select>
                        <select required><option value="wedding">Wedding</option><option value="corporate">Corporate</option></select>
                        <select required><option value="refrigerated">Refrigerated</option><option value="room-temp">Room Temp</option></select>
                        <select required><option value="regular">Regular</option><option value="occasional">Occasional</option></select>
                        <select required><option value="all">All Seasons</option></select>
                        <select required><option value="buffet">Buffet</option></select>
                        <select required><option value="urban">Urban</option></select>
                        <select required><option value="moderate">Moderate</option></select>
                        <button type="submit">Recalculate</button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default AccountDetails;