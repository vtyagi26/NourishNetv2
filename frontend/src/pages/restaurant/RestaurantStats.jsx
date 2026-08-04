import React, { useEffect, useState } from "react";
import { getRestaurantStats } from "../../api/donationApi";
import { motion } from "framer-motion";
import { BarChart3, Package, Utensils, MapPin, CheckCircle2, Loader2, Award, Truck, AlertCircle } from "lucide-react";

const RestaurantStats = () => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {
        try {
            const data = await getRestaurantStats();
            setStats(data);
        } catch (err) {
            console.error("Failed to load restaurant stats:", err);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-[calc(100vh-73px)] bg-[#050B14] flex flex-col items-center justify-center relative overflow-hidden">
                <Loader2 size={48} className="animate-spin text-emerald-500 mb-4 relative z-10" />
                <h2 className="text-xl font-medium text-slate-300 relative z-10">Calculating your donation impact...</h2>
            </div>
        );
    }

    return (
        <div className="min-h-[calc(100vh-73px)] bg-[#050B14] text-slate-200 relative overflow-hidden pb-20">
            {/* Background glowing background */}
            <div className="absolute inset-0 z-0 pointer-events-none fixed">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
                <div className="absolute top-[20%] left-[-10%] w-[40vw] h-[40vw] bg-emerald-500/10 blur-[120px] rounded-full mix-blend-screen" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] bg-cyan-500/10 blur-[120px] rounded-full mix-blend-screen" />
            </div>

            <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-12 relative z-10">
                <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-emerald-500 to-cyan-400 flex items-center justify-center shadow-[0_0_20px_rgba(16,185,129,0.3)]">
                        <BarChart3 className="text-white" size={24} />
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold text-white tracking-tight">Donation Impact Analytics</h1>
                        <p className="text-slate-400 text-sm mt-1">Verified stats strictly based on completed volunteer deliveries.</p>
                    </div>
                </motion.div>

                {/* Important Verification Badge Banner */}
                <div className="mb-10 p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs flex items-center gap-3">
                    <CheckCircle2 size={20} className="text-emerald-400 shrink-0" />
                    <span>
                        <strong>Verified Impact Guarantee:</strong> Food statistics below only include donations that have been physically delivered and marked <strong>COMPLETED</strong> by verified volunteer delivery partners.
                    </span>
                </div>

                {/* Stat Cards */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
                    <div className="bg-[#0A1120]/80 border border-white/10 p-6 rounded-2xl backdrop-blur-xl">
                        <div className="flex items-center gap-3 text-emerald-400 mb-2">
                            <Package size={20} />
                            <span className="text-xs font-bold uppercase tracking-wider">Total Food Saved</span>
                        </div>
                        <h3 className="text-3xl font-extrabold text-white">{stats?.total_food_saved_kg || 0} <span className="text-lg font-normal text-slate-400">kg</span></h3>
                    </div>

                    <div className="bg-[#0A1120]/80 border border-white/10 p-6 rounded-2xl backdrop-blur-xl">
                        <div className="flex items-center gap-3 text-cyan-400 mb-2">
                            <Utensils size={20} />
                            <span className="text-xs font-bold uppercase tracking-wider">Meals Provided</span>
                        </div>
                        <h3 className="text-3xl font-extrabold text-white">~{stats?.meals_provided || 0}</h3>
                    </div>

                    <div className="bg-[#0A1120]/80 border border-white/10 p-6 rounded-2xl backdrop-blur-xl">
                        <div className="flex items-center gap-3 text-teal-400 mb-2">
                            <CheckCircle2 size={20} />
                            <span className="text-xs font-bold uppercase tracking-wider">Completed Deliveries</span>
                        </div>
                        <h3 className="text-3xl font-extrabold text-white">{stats?.completed_count || 0}</h3>
                    </div>

                    <div className="bg-[#0A1120]/80 border border-white/10 p-6 rounded-2xl backdrop-blur-xl">
                        <div className="flex items-center gap-3 text-amber-400 mb-2">
                            <MapPin size={20} />
                            <span className="text-xs font-bold uppercase tracking-wider">Locations Served</span>
                        </div>
                        <h3 className="text-3xl font-extrabold text-white">{stats?.locations_breakdown?.length || 0}</h3>
                    </div>
                </div>

                {/* Locations Breakdown Section */}
                <div className="mb-12">
                    <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                        <MapPin className="text-cyan-400" size={22} />
                        Destinations & Locations Received Food
                    </h2>

                    {(!stats?.locations_breakdown || stats.locations_breakdown.length === 0) ? (
                        <div className="bg-[#0A1120]/60 border border-white/10 rounded-2xl p-8 text-center text-slate-400 text-sm">
                            No completed delivery locations recorded yet. Food statistics update when volunteers complete delivery drops.
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {stats.locations_breakdown.map((loc, idx) => (
                                <div key={idx} className="bg-[#0A1120]/80 border border-white/10 rounded-2xl p-6 backdrop-blur-xl hover:border-cyan-500/30 transition-all">
                                    <div className="flex justify-between items-start mb-3">
                                        <h3 className="font-bold text-white text-base truncate">{loc.ngo_name}</h3>
                                        <span className="bg-cyan-500/20 text-cyan-400 text-xs font-bold px-2.5 py-1 rounded-md border border-cyan-500/20">
                                            {loc.count} {loc.count === 1 ? 'Delivery' : 'Deliveries'}
                                        </span>
                                    </div>
                                    <p className="text-slate-400 text-xs mb-4 truncate flex items-center gap-1.5">
                                        <MapPin size={14} className="text-slate-500 shrink-0" />
                                        {loc.destination_address}
                                    </p>
                                    <div className="border-t border-white/5 pt-3 flex justify-between items-center text-xs">
                                        <span className="text-slate-400">Total Food Delivered:</span>
                                        <span className="text-emerald-400 font-bold">{loc.total_kg.toFixed(1)} kg</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* History Log */}
                <div>
                    <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                        <Truck className="text-emerald-400" size={22} />
                        Completed Rescue Deliveries History
                    </h2>

                    {(!stats?.completed_history || stats.completed_history.length === 0) ? (
                        <div className="bg-[#0A1120]/60 border border-white/10 rounded-2xl p-8 text-center text-slate-400 text-sm">
                            No completed rescues logged yet.
                        </div>
                    ) : (
                        <div className="bg-[#0A1120]/80 border border-white/10 rounded-2xl overflow-hidden backdrop-blur-xl">
                            <div className="overflow-x-auto">
                                <table className="w-full text-left text-sm text-slate-300">
                                    <thead className="bg-white/5 text-xs text-slate-400 uppercase tracking-wider border-b border-white/10">
                                        <tr>
                                            <th className="px-6 py-4">Food Item</th>
                                            <th className="px-6 py-4">Quantity</th>
                                            <th className="px-6 py-4">NGO Partner</th>
                                            <th className="px-6 py-4">Volunteer Partner</th>
                                            <th className="px-6 py-4">Destination</th>
                                            <th className="px-6 py-4">Status</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-white/5">
                                        {stats.completed_history.map((item, i) => (
                                            <tr key={i} className="hover:bg-white/[0.02] transition-colors">
                                                <td className="px-6 py-4 font-bold text-white">{item.food_name} <span className="text-xs font-normal text-slate-400 block">{item.food_type}</span></td>
                                                <td className="px-6 py-4 font-bold text-emerald-400">{item.quantity} kg</td>
                                                <td className="px-6 py-4">{item.ngo_name}</td>
                                                <td className="px-6 py-4 text-cyan-400 font-medium">{item.volunteer_name}</td>
                                                <td className="px-6 py-4 text-xs max-w-xs truncate">{item.destination_address}</td>
                                                <td className="px-6 py-4">
                                                    <span className="px-2.5 py-1 rounded-md text-xs font-bold bg-green-500/20 text-green-400 border border-green-500/20">
                                                        COMPLETED
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default RestaurantStats;
