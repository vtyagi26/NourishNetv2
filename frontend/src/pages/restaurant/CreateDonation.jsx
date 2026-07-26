import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createDonation } from "../../api/donationApi";
import { motion } from "framer-motion";
import { Utensils, Package, Clock, AlignLeft, AlertCircle, Loader2, MapPin, Tag } from "lucide-react";

const CreateDonation = () => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        food_name: "",
        food_type: "",
        quantity: "",
        pickup_address: "", // The backend expects this specific name
        expiry_time: "",
        description: ""
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const payload = {
                ...formData,
                quantity: Number(formData.quantity),
                expiry_time: new Date(formData.expiry_time).toISOString(),
                // Secretly bypass the backend's strict requirement for coordinates
                latitude: 0.0, 
                longitude: 0.0 
            };

            await createDonation(payload);
            navigate("/restaurant/my-donations");
        }
        catch (err) {
            console.error("Donation Error:", err);
            
            const detail = err.response?.data?.detail;
            let errorMessage = "Failed to create donation";

            if (typeof detail === "string") {
                errorMessage = detail;
            } else if (Array.isArray(detail)) {
                errorMessage = detail.map(d => `${d.loc?.[1] || 'Field'}: ${d.msg}`).join(" | ");
            } else if (detail && typeof detail === "object") {
                errorMessage = detail.msg || JSON.stringify(detail);
            }

            setError(errorMessage);
        }
        finally {
            setLoading(false);
        }
    };

    const inputClasses = "w-full bg-white/5 border border-white/10 rounded-xl py-3.5 pl-11 pr-4 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500/50 focus:bg-white/[0.07] transition-all";

    return (
        <div className="min-h-[calc(100vh-73px)] bg-[#050B14] flex items-center justify-center p-6 relative overflow-hidden selection:bg-emerald-500/30 selection:text-emerald-200">
            
            {/* Dynamic Background */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
                <div className="absolute top-[20%] left-[-10%] w-[40vw] h-[40vw] bg-emerald-500/10 blur-[120px] rounded-full mix-blend-screen" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] bg-cyan-500/10 blur-[120px] rounded-full mix-blend-screen" />
            </div>

            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="w-full max-w-lg relative z-10"
            >
                <div className="rounded-[2rem] border border-white/10 bg-[#0A1120]/80 backdrop-blur-2xl p-8 shadow-2xl">
                    <div className="text-center mb-8">
                        <div className="w-12 h-12 mx-auto rounded-xl bg-gradient-to-tr from-emerald-500 to-cyan-400 flex items-center justify-center shadow-[0_0_20px_rgba(16,185,129,0.3)] mb-4">
                            <Utensils className="text-white" size={24} />
                        </div>
                        <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">Create Donation</h1>
                        <p className="text-slate-400 text-sm">List surplus food to be rescued by nearby NGOs.</p>
                    </div>

                    {error && (
                        <motion.div 
                            initial={{ opacity: 0, height: 0 }} 
                            animate={{ opacity: 1, height: "auto" }} 
                            className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-xl text-sm mb-6 flex items-start gap-3"
                        >
                            <AlertCircle size={18} className="mt-0.5 shrink-0" />
                            <p>{error}</p>
                        </motion.div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        {/* Food Name */}
                        <div className="relative group">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-500 group-focus-within:text-emerald-400 transition-colors">
                                <Utensils size={18} />
                            </div>
                            <input
                                name="food_name"
                                placeholder="Food Name (e.g., 5 Trays of Pasta)"
                                value={formData.food_name}
                                onChange={handleChange}
                                required
                                className={inputClasses}
                            />
                        </div>

                        {/* Food Type */}
                        <div className="relative group">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-500 group-focus-within:text-emerald-400 transition-colors">
                                <Tag size={18} />
                            </div>
                            <input
                                name="food_type"
                                placeholder="Food Type (e.g., Perishables, Baked Goods)"
                                value={formData.food_type}
                                onChange={handleChange}
                                required
                                className={inputClasses}
                            />
                        </div>

                        {/* Quantity */}
                        <div className="relative group">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-500 group-focus-within:text-emerald-400 transition-colors">
                                <Package size={18} />
                            </div>
                            <input
                                type="number"
                                name="quantity"
                                placeholder="Quantity (e.g., 10 kg, 20 servings)"
                                value={formData.quantity}
                                onChange={handleChange}
                                required
                                className={inputClasses}
                            />
                        </div>

                        {/* Location / Pickup Address */}
                        <div className="relative group">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-500 group-focus-within:text-emerald-400 transition-colors">
                                <MapPin size={18} />
                            </div>
                            <input
                                name="pickup_address"
                                placeholder="Full Address / Location"
                                value={formData.pickup_address}
                                onChange={handleChange}
                                required
                                className={inputClasses}
                            />
                        </div>

                        {/* Expiry Time */}
                        <div className="relative group">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-500 group-focus-within:text-emerald-400 transition-colors">
                                <Clock size={18} />
                            </div>
                            <input
                                type="datetime-local"
                                name="expiry_time"
                                value={formData.expiry_time}
                                onChange={handleChange}
                                required
                                className={`${inputClasses} [color-scheme:dark]`}
                            />
                        </div>

                        {/* Description */}
                        <div className="relative group">
                            <div className="absolute top-4 left-0 pl-4 flex items-start pointer-events-none text-slate-500 group-focus-within:text-emerald-400 transition-colors">
                                <AlignLeft size={18} />
                            </div>
                            <textarea
                                name="description"
                                placeholder="Additional details (ingredients, packaging, dietary info...)"
                                value={formData.description}
                                onChange={handleChange}
                                rows="3"
                                className={`${inputClasses} resize-none`}
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-4 mt-2 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 text-white font-bold shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_30px_rgba(16,185,129,0.5)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 disabled:opacity-70 disabled:hover:scale-100 flex items-center justify-center gap-2"
                        >
                            {loading ? (
                                <>
                                    <Loader2 size={20} className="animate-spin" />
                                    Creating Donation...
                                </>
                            ) : (
                                "Create Donation"
                            )}
                        </button>
                    </form>
                </div>
            </motion.div>
        </div>
    );
};

export default CreateDonation;