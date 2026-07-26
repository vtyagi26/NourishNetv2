import React, { useState } from "react";
import { motion } from "framer-motion";
import { Calculator, Sparkles, HeartHandshake, Loader2 } from "lucide-react";

const SurplusPredictor = () => {
    const [formData, setFormData] = useState({
        day_of_week: "Friday",
        total_customers: 200,
        food_prepared_kg: 150,
        average_temperature_c: 25,
        special_event: 0,
        historical_avg_wastage_kg: 12
    });

    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleCalculate = async (e) => {
        e.preventDefault();
        setLoading(true);
        setResult(null);

        // Simulating prediction response matching the backend calculation
        setTimeout(() => {
            const prep = Number(formData.food_prepared_kg);
            const cust = Number(formData.total_customers);
            const event = Number(formData.special_event);
            
            const estimated = Math.max(1.5, (prep * 0.12) - (cust * 0.025) + (event * 4)).toFixed(2);

            setResult({
                predicted_surplus_kg: estimated,
                recommendation: `Projected surplus of ${estimated} kg detected. Pre-schedule a volunteer pickup to route this safely to a nearby food bank.`
            });
            setLoading(false);
        }, 700);
    };

    return (
        <div className="max-w-4xl mx-auto p-8 bg-[#0A1120]/80 rounded-[2rem] border border-white/10 backdrop-blur-xl text-slate-200 shadow-2xl my-8">
            <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-500 to-cyan-400 flex items-center justify-center shadow-[0_0_20px_rgba(16,185,129,0.3)]">
                    <Calculator className="text-white" size={24} />
                </div>
                <div>
                    <h2 className="text-2xl font-bold text-white">Daily Surplus Food Predictor</h2>
                    <p className="text-sm text-slate-400">Forecast extra prepared portions to streamline food bank donations.</p>
                </div>
            </div>

            <form onSubmit={handleCalculate} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Day of the Week</label>
                    <select name="day_of_week" value={formData.day_of_week} onChange={handleChange} className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white text-sm focus:outline-none focus:border-emerald-500 [&>option]:bg-[#0A1120]">
                      {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"].map(d => (
                        <option key={d} value={d}>{d}</option>
                      ))}
                    </select>
                </div>

                <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Expected Customer Footfall</label>
                    <input type="number" name="total_customers" value={formData.total_customers} onChange={handleChange} className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white text-sm focus:outline-none focus:border-emerald-500" />
                </div>

                <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Total Food Prepared (kg)</label>
                    <input type="number" step="0.5" name="food_prepared_kg" value={formData.food_prepared_kg} onChange={handleChange} className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white text-sm focus:outline-none focus:border-emerald-500" />
                </div>

                <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Ambient Temperature (°C)</label>
                    <input type="number" step="0.1" name="average_temperature_c" value={formData.average_temperature_c} onChange={handleChange} className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white text-sm focus:outline-none focus:border-emerald-500" />
                </div>

                <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Special Event / Holiday?</label>
                    <select name="special_event" value={formData.special_event} onChange={handleChange} className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white text-sm focus:outline-none focus:border-emerald-500 [&>option]:bg-[#0A1120]">
                        <option value={0}>No (Normal Day)</option>
                        <option value={1}>Yes (Festival / Party)</option>
                    </select>
                </div>

                <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Typical Past Wastage (kg)</label>
                    <input type="number" name="historical_avg_wastage_kg" value={formData.historical_avg_wastage_kg} onChange={handleChange} className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white text-sm focus:outline-none focus:border-emerald-500" />
                </div>

                <div className="md:col-span-2">
                    <button type="submit" disabled={loading} className="w-full py-4 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 text-white font-bold flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_25px_rgba(16,185,129,0.5)] transition-all">
                        {loading ? <Loader2 size={20} className="animate-spin" /> : <Sparkles size={20} />}
                        Predict Surplus Food for Donation
                    </button>
                </div>
            </form>

            {result && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-8 p-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                    <div className="flex items-center gap-3 mb-2">
                        <HeartHandshake size={24} />
                        <h3 className="text-lg font-bold">Surplus Forecast: <span className="text-white">{result.predicted_surplus_kg} kg</span> Available</h3>
                    </div>
                    <p className="text-sm text-slate-300 bg-white/5 p-4 rounded-xl border border-white/5">{result.recommendation}</p>
                </motion.div>
            )}
        </div>
    );
};

export default SurplusPredictor;