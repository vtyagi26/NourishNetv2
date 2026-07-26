import { useState } from "react";

function DonationForm({ onSubmit }) {
    const [form, setForm] = useState({
        food_name: "",
        food_type: "",
        quantity: "",
        predicted_waste: "",
        pickup_address: "",
        latitude: "",
        longitude: "",
        expiry_time: ""
    });

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const submitHandler = (e) => {
        e.preventDefault();
        onSubmit({
            ...form,
            quantity: Number(form.quantity),
            predicted_waste: Number(form.predicted_waste),
            latitude: Number(form.latitude),
            longitude: Number(form.longitude)
        });
    };

    const inputClasses = "w-full bg-white/5 border border-white/10 rounded-xl py-3.5 px-4 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500/50 focus:bg-white/[0.07] transition-all";

    return (
        <form onSubmit={submitHandler} className="bg-white/5 rounded-[2rem] shadow-2xl p-8 space-y-5 border border-white/10 backdrop-blur-xl">
            <h2 className="text-2xl font-bold text-white mb-6">
                Donation Details
            </h2>

            <input
                className={inputClasses}
                name="food_name"
                placeholder="Food Name"
                value={form.food_name}
                onChange={handleChange}
                required
            />
            <input
                className={inputClasses}
                name="food_type"
                placeholder="Food Type (e.g., Perishable, Baked Goods)"
                value={form.food_type}
                onChange={handleChange}
                required
            />
            <input
                className={inputClasses}
                type="number"
                name="quantity"
                placeholder="Quantity (kg)"
                value={form.quantity}
                onChange={handleChange}
                required
            />
            <input
                className={inputClasses}
                type="number"
                name="predicted_waste"
                placeholder="Predicted Waste (kg - Optional)"
                value={form.predicted_waste}
                onChange={handleChange}
            />
            <input
                className={inputClasses}
                name="pickup_address"
                placeholder="Complete Pickup Address"
                value={form.pickup_address}
                onChange={handleChange}
                required
            />

            <div className="grid md:grid-cols-2 gap-4">
                <input
                    className={inputClasses}
                    type="number"
                    step="any"
                    name="latitude"
                    placeholder="Latitude"
                    value={form.latitude}
                    onChange={handleChange}
                />
                <input
                    className={inputClasses}
                    type="number"
                    step="any"
                    name="longitude"
                    placeholder="Longitude"
                    value={form.longitude}
                    onChange={handleChange}
                />
            </div>

            <input
                className={`${inputClasses} [color-scheme:dark]`}
                type="datetime-local"
                name="expiry_time"
                value={form.expiry_time}
                onChange={handleChange}
                required
            />

            <button
                type="submit"
                className="w-full bg-gradient-to-r from-emerald-500 to-cyan-500 hover:shadow-[0_0_25px_rgba(16,185,129,0.4)] hover:scale-[1.02] text-white font-bold py-4 rounded-xl transition-all mt-4"
            >
                Submit Donation
            </button>
        </form>
    );
}

export default DonationForm;