import classes from "./Signup.module.css";
import axios from "axios";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useRef, useState } from "react";

import "@geoapify/geocoder-autocomplete/styles/minimal.css";
import { GeocoderAutocomplete } from "@geoapify/geocoder-autocomplete";

const Signup = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const userType = location.state?.userType || "restaurant";
  const [existingUser, setExistingUser] = useState(false);

  const geoapifyRef = useRef(null);

  const [formData, setFormData] = useState({
    bankName: "",
    restaurantName: "",
    email: "",
    password: "",
    area: "",
    pincode: "",
  });

  useEffect(() => {
    if (existingUser) return;
    if (!geoapifyRef.current) return;

    const apiKey = import.meta.env.VITE_GEOAPIFY_API_KEY;

    if (!apiKey) {
      console.error("Missing VITE_GEOAPIFY_API_KEY in .env file");
      return;
    }

    geoapifyRef.current.innerHTML = "";

    const autocomplete = new GeocoderAutocomplete(
      geoapifyRef.current,
      apiKey,
      {
        placeholder: "Search Area",
      }
    );

    autocomplete.on("select", (location) => {
      if (!location?.properties) return;

      setFormData((prev) => ({
        ...prev,
        area: location.properties.formatted || "",
        pincode: location.properties.postcode || prev.pincode,
      }));
    });

    return () => {
      if (geoapifyRef.current) {
        geoapifyRef.current.innerHTML = "";
      }
    };
  }, [existingUser]);

  const handleInputChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.id]: e.target.value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const baseUrl = "http://localhost:8000";

    const submissionData = {
      email: formData.email,
      password: formData.password,
      area: formData.area,
      pincode: parseInt(formData.pincode) || 0,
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

        const nameKey =
          userType === "foodBank" ? "bankName" : "restaurantName";

        const currentUser = users.find(
          (u) =>
            u.password === formData.password &&
            u[nameKey] === formData[nameKey]
        );

        if (currentUser) {
          navigate(
            `/${
              userType === "foodBank"
                ? "availablerestaurants"
                : "donationrequests"
            }/${currentUser.id}`
          );
        } else {
          alert("Incorrect credentials");
        }
      } else {
        const res = await axios.post(
          `${baseUrl}/${userType}/create`,
          submissionData
        );

        navigate(
          `/${
            userType === "foodBank"
              ? "availablerestaurants"
              : "donationrequests"
          }/${res.data.id}`
        );
      }
    } catch (error) {
      console.error("Submission Error:", error.response?.data || error);
      alert("Validation Error. Check console for details.");
    }
  };

  return (
    <div className={classes.signup}>
      <div className={classes.signupContainer}>
        <h1>
          {existingUser ? "Sign In" : "Sign Up"} for{" "}
          {userType === "foodBank" ? "Food Bank" : "Restaurant"}
        </h1>

        <form onSubmit={handleSubmit} className={classes.signupForm}>
          <input
            id={userType === "foodBank" ? "bankName" : "restaurantName"}
            placeholder={
              userType === "foodBank" ? "Bank Name" : "Restaurant Name"
            }
            value={
              userType === "foodBank"
                ? formData.bankName
                : formData.restaurantName
            }
            onChange={handleInputChange}
            required
          />

          {!existingUser && (
            <>
              <input
                id="email"
                type="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleInputChange}
                required
              />

              <div style={{ marginTop: "10px", textAlign: "left" }}>
                <div ref={geoapifyRef}></div>
              </div>

              <input
                id="area"
                type="text"
                placeholder="Selected Area"
                value={formData.area}
                onChange={handleInputChange}
                required
              />

              <input
                id="pincode"
                type="text"
                placeholder="Pincode"
                value={formData.pincode}
                onChange={handleInputChange}
                required
              />
            </>
          )}

          <input
            id="password"
            type="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleInputChange}
            required
          />

          <div className={classes.existingUser}>
            <label>Existing User</label>
            <input
              type="checkbox"
              checked={existingUser}
              onChange={() => setExistingUser((prev) => !prev)}
            />
          </div>

          <button type="submit">
            {existingUser ? "Login" : "Register"}
          </button>
        </form>

        <Link to="/" className={classes.link}>
          Go back to Home
        </Link>
      </div>
    </div>
  );
};

export default Signup;