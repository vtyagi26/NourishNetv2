import classes from "./Signup.module.css";
import axios from "axios";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import { GeoapifyGeocoderAutocomplete, GeoapifyContext } from '@geoapify/react-geocoder-autocomplete';
import '@geoapify/geocoder-autocomplete/styles/minimal.css';

const Signup = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const userType = location.state?.userType || "restaurant";
    const [existingUser, setExistingUser] = useState(false);

    const [formData, setFormData] = useState({
        bankName: "",
        restaurantName: "",
        email: "",
        password: "",
        area: "",
        pincode: "",
    });

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.id]: e.target.value });
    };

    const onPlaceSelect = (value) => {
        if (value) {
            setFormData({ ...formData, area: value.properties.formatted });
        }
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        const baseUrl = "http://localhost:8000";
        
        // DATA CLEANING: Ensure types match the Backend Pydantic models
        const submissionData = {
            email: formData.email,
            password: formData.password,
            area: formData.area,
            pincode: parseInt(formData.pincode) || 0, // Convert string to int
        };

        if (userType === "foodBank") {
            submissionData.bankName = formData.bankName;
        } else {
            submissionData.restaurantName = formData.restaurantName;
            submissionData.predictedWaste = 0.0;
            submissionData.currentWaste = 0.0;
            submissionData.foodBankAccepted = "none";
            submissionData.foodBankPending = "none";
            submissionData.foodItems = "none";
        }

        try {
            if (existingUser) {
                const { data: users } = await axios.get(`${baseUrl}/${userType}/get`);
                const nameKey = userType === "foodBank" ? "bankName" : "restaurantName";
                
                const currentUser = users.find(u => 
                    u.password === formData.password && u[nameKey] === formData[nameKey]
                );

                if (currentUser) {
                    navigate(`/${userType === "foodBank" ? "availablerestaurants" : "donationrequests"}/${currentUser.id}`);
                } else {
                    alert("Incorrect credentials");
                }
            } else {
                // Post the cleaned data
                const res = await axios.post(`${baseUrl}/${userType}/create`, submissionData);
                // Navigate using the actual ID created by the database
                navigate(`/${userType === "foodBank" ? "availablerestaurants" : "donationrequests"}/${res.data.id}`);
            }
        } catch (error) {
            console.error("Submission Error:", error.response?.data);
            alert("Validation Error. Check console for details.");
        }
    };

    return (
        <GeoapifyContext apiKey={import.meta.env.VITE_GEOAPIFY_API_KEY}>
            <div className={classes.signup}>
                <div className={classes.signupContainer}>
                    <h1>{existingUser ? "Sign In" : "Sign Up"} for {userType === "foodBank" ? "Food Bank" : "Restaurant"}</h1>
                    <form onSubmit={handleSubmit} className={classes.signupForm}>
                        <input 
                            id={userType === "foodBank" ? "bankName" : "restaurantName"}
                            placeholder={userType === "foodBank" ? "Bank Name" : "Restaurant Name"}
                            onChange={handleInputChange} 
                            required 
                        />
                        {!existingUser && (
                            <>
                                <input id="email" type="email" placeholder="Email Address" onChange={handleInputChange} required />
                                <div style={{marginTop: '10px', textAlign: 'left'}}>
                                    <GeoapifyGeocoderAutocomplete placeholder="Search Area" placeSelect={onPlaceSelect} />
                                </div>
                                <input id="pincode" type="text" placeholder="Pincode" onChange={handleInputChange} required />
                            </>
                        )}
                        <input id="password" type="password" placeholder="Password" onChange={handleInputChange} required />
                        
                        <div className={classes.existingUser}>
                            <label>Existing User</label>
                            <input type="checkbox" checked={existingUser} onChange={() => setExistingUser(!existingUser)} />
                        </div>
                        <button type="submit">{existingUser ? "Login" : "Register"}</button>
                    </form>
                    <Link to="/" className={classes.link}>Go back to Home</Link>
                </div>
            </div>
        </GeoapifyContext>
    );
};

export default Signup;