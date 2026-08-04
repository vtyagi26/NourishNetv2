import React, { useEffect, useState } from "react";
import { getCompletedDeliveries15Days } from "../../api/deliveryApi";
import { motion } from "framer-motion";
import { CheckCircle2, Calendar, MapPin, Loader2, Inbox, Utensils, Package, Award } from "lucide-react";

const CompletedDeliveries = () => {
    const [deliveries, setDeliveries] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchCompleted();
    }, []);

    const fetchCompleted = async () => {
        try {
            const data = await getCompletedDeliveries15Days();
            setDeliveries(data || []);
        } catch (err) {
            console.error("Failed to load completed deliveries:", err);
        } finally {
            setLoading(false);
        }
    };

    const totalKg = deliveries.reduce((acc, d) => acc + (d.claim?.donation?.quantity || 0), 0);
    const mealsServed = Math.round(totalKg * 2);

    if (loading) {
        return (
            <div className="min-h-[calc(100vh-73px)] bg-[#050B14] flex flex-col items-center justify-center relative overflow-hidden">
                <Loader2 size={48} className="animate-spin text-green-500 mb-4 relative z-10" />
                <h2 className="text-xl font-medium text-slate-300 relative z-10">Loading completed history...</h2>
            </div>
        );
    }

    return (
        <div className="min-h-[calc(100vh-73px)] bg-[#050B14] text-slate-200 relative overflow-hidden pb-20">
            {/* Background pattern */}
            <div className="absolute inset-0 z-0 pointer-events-none fixed">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
                <div className="absolute top-[20%] left-[-10%] w-[40vw] h-[40vw] bg-emerald-500/10 blur-[120px] rounded-full mix-blend-screen" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] bg-teal-500/10 blur-[120px] rounded-full mix-blend-screen" />
            </div>

            <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-12 relative z-10">
                <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-4 mb-10">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center shadow-[0_0_20px_rgba(16,185,129,0.3)]">
                        <CheckCircle2 className="text-white" size={24} />
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold text-white tracking-tight">Completed Deliveries</h1>
                        <p className="text-slate-400 text-sm mt-1">Deliveries successfully completed in the last 15 days.</p>
                    </div>
                </motion.div>

                {/* Stat Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                    <div className="bg-[#0A1120]/80 border border-white/10 p-6 rounded-2xl backdrop-blur-xl">
                        <div className="flex items-center gap-3 text-emerald-400 mb-2">
                            <Award size={20} />
                            <span className="text-xs font-bold uppercase tracking-wider">Completed (15 Days)</span>
                        </div>
                        <h3 className="text-3xl font-extrabold text-white">{deliveries.length}</h3>
                    </div>

                    <div className="bg-[#0A1120]/80 border border-white/10 p-6 rounded-2xl backdrop-blur-xl">
                        <div className="flex items-center gap-3 text-cyan-400 mb-2">
                            <Package size={20} />
                            <span className="text-xs font-bold uppercase tracking-wider">Total Food Delivered</span>
                        </div>
                        <h3 className="text-3xl font-extrabold text-white">{totalKg.toFixed(1)} <span className="text-lg font-normal text-slate-400">kg</span></h3>
                    </div>

                    <div className="bg-[#0A1120]/80 border border-white/10 p-6 rounded-2xl backdrop-blur-xl">
                        <div className="flex items-center gap-3 text-amber-400 mb-2">
                            <Utensils size={20} />
                            <span className="text-xs font-bold uppercase tracking-wider">Meals Provided</span>
                        </div>
                        <h3 className="text-3xl font-extrabold text-white">~{mealsServed}</h3>
                    </div>
                </div>

                {deliveries.length === 0 ? (
                    <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="w-full rounded-[2rem] border border-white/10 bg-[#0A1120]/60 backdrop-blur-xl p-12 text-center shadow-xl flex flex-col items-center justify-center min-h-[40vh]">
                        <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-6">
                            <Inbox size={32} className="text-slate-500" />
                        </div>
                        <h3 className="text-xl font-bold text-white mb-2">No completed deliveries in last 15 days</h3>
                        <p className="text-slate-400 max-w-sm mx-auto">When you finish assigned deliveries, they will appear in this history log.</p>
                    </motion.div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {deliveries.map((d) => (
                            <motion.div key={d.id} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="bg-[#0A1120]/80 border border-white/10 rounded-2xl p-6 backdrop-blur-xl hover:border-emerald-500/30 transition-all">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <h3 className="text-lg font-bold text-white mb-1">{d.claim?.donation?.food_name || `Delivery #${d.id}`}</h3>
                                        <p className="text-xs text-slate-400">Delivery ID: #{d.id} • Claim ID: #{d.claim_id}</p>
                                    </div>
                                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-green-500/20 text-green-400 border border-green-500/20 flex items-center gap-1">
                                        <CheckCircle2 size={12} /> DELIVERED
                                    </span>
                                </div>

                                <div className="space-y-2 bg-white/5 rounded-xl p-4 border border-white/5 text-sm mb-4">
                                    <div className="flex items-center gap-2 text-slate-300">
                                        <MapPin size={16} className="text-cyan-400 shrink-0" />
                                        <span className="truncate">{d.destination_address || d.claim?.donation?.pickup_address || "Destination"}</span>
                                    </div>
                                    <div className="flex justify-between items-center text-xs text-slate-400 border-t border-white/5 pt-2 mt-2">
                                        <span>Quantity: <strong className="text-white">{d.claim?.donation?.quantity || "N/A"} kg</strong></span>
                                        <span className="flex items-center gap-1">
                                            <Calendar size={12} /> {new Date(d.created_at).toLocaleDateString()}
                                        </span>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default CompletedDeliveries;
