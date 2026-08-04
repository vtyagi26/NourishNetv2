import React, { useEffect, useState } from "react";
import { getCompletedClaimsHistory } from "../../api/claimApi";
import { motion } from "framer-motion";
import { CheckCircle2, Utensils, Package, Store, Calendar, Loader2, Inbox, Truck, MapPin } from "lucide-react";

const CompletedClaims = () => {
    const [history, setHistory] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchHistory();
    }, []);

    const fetchHistory = async () => {
        try {
            const data = await getCompletedClaimsHistory();
            setHistory(data);
        } catch (err) {
            console.error("Failed to load completed claims history:", err);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-[calc(100vh-73px)] bg-[#050B14] flex flex-col items-center justify-center relative overflow-hidden">
                <Loader2 size={48} className="animate-spin text-cyan-500 mb-4 relative z-10" />
                <h2 className="text-xl font-medium text-slate-300 relative z-10">Loading completed claims history...</h2>
            </div>
        );
    }

    return (
        <div className="min-h-[calc(100vh-73px)] bg-[#050B14] text-slate-200 relative overflow-hidden pb-20">
            {/* Background design */}
            <div className="absolute inset-0 z-0 pointer-events-none fixed">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
                <div className="absolute top-[20%] left-[-10%] w-[40vw] h-[40vw] bg-cyan-500/10 blur-[120px] rounded-full mix-blend-screen" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] bg-blue-500/10 blur-[120px] rounded-full mix-blend-screen" />
            </div>

            <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-12 relative z-10">
                <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-4 mb-10">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-500 flex items-center justify-center shadow-[0_0_20px_rgba(6,182,212,0.3)]">
                        <CheckCircle2 className="text-white" size={24} />
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold text-white tracking-tight">Completed Claims History</h1>
                        <p className="text-slate-400 text-sm mt-1">Overview of all food donations claimed and received by your organization.</p>
                    </div>
                </motion.div>

                {/* Summary Stat Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                    <div className="bg-[#0A1120]/80 border border-white/10 p-6 rounded-2xl backdrop-blur-xl">
                        <div className="flex items-center gap-3 text-cyan-400 mb-2">
                            <Package size={20} />
                            <span className="text-xs font-bold uppercase tracking-wider">Total Food Received</span>
                        </div>
                        <h3 className="text-3xl font-extrabold text-white">{history?.total_food_received_kg || 0} <span className="text-lg font-normal text-slate-400">kg</span></h3>
                    </div>

                    <div className="bg-[#0A1120]/80 border border-white/10 p-6 rounded-2xl backdrop-blur-xl">
                        <div className="flex items-center gap-3 text-blue-400 mb-2">
                            <Utensils size={20} />
                            <span className="text-xs font-bold uppercase tracking-wider">Meals Distributed</span>
                        </div>
                        <h3 className="text-3xl font-extrabold text-white">~{history?.meals_distributed || 0}</h3>
                    </div>

                    <div className="bg-[#0A1120]/80 border border-white/10 p-6 rounded-2xl backdrop-blur-xl">
                        <div className="flex items-center gap-3 text-emerald-400 mb-2">
                            <Store size={20} />
                            <span className="text-xs font-bold uppercase tracking-wider">Partner Restaurants</span>
                        </div>
                        <h3 className="text-3xl font-extrabold text-white">{history?.restaurant_breakdown?.length || 0}</h3>
                    </div>
                </div>

                {/* Restaurant Breakdown Section */}
                <div className="mb-12">
                    <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                        <Store className="text-cyan-400" size={22} />
                        Food Sources by Restaurant Partner
                    </h2>

                    {(!history?.restaurant_breakdown || history.restaurant_breakdown.length === 0) ? (
                        <div className="bg-[#0A1120]/60 border border-white/10 rounded-2xl p-8 text-center text-slate-400 text-sm">
                            No restaurant source data available yet.
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {history.restaurant_breakdown.map((r, idx) => (
                                <div key={idx} className="bg-[#0A1120]/80 border border-white/10 rounded-2xl p-6 backdrop-blur-xl hover:border-cyan-500/30 transition-all">
                                    <div className="flex justify-between items-start mb-4">
                                        <h3 className="font-bold text-white text-base truncate">{r.restaurant_name}</h3>
                                        <span className="bg-cyan-500/20 text-cyan-400 text-xs font-bold px-2.5 py-1 rounded-md border border-cyan-500/20">
                                            {r.claims_count} {r.claims_count === 1 ? 'Rescue' : 'Rescues'}
                                        </span>
                                    </div>
                                    <div className="border-t border-white/5 pt-3 flex justify-between items-center text-xs">
                                        <span className="text-slate-400">Total Food Received:</span>
                                        <span className="text-cyan-400 font-bold text-sm">{r.total_kg.toFixed(1)} kg</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* History Log Table */}
                <div>
                    <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                        <CheckCircle2 className="text-green-400" size={22} />
                        Completed Claims Log
                    </h2>

                    {(!history?.completed_history || history.completed_history.length === 0) ? (
                        <div className="bg-[#0A1120]/60 border border-white/10 rounded-2xl p-8 text-center text-slate-400 text-sm">
                            No completed claims logged yet.
                        </div>
                    ) : (
                        <div className="bg-[#0A1120]/80 border border-white/10 rounded-2xl overflow-hidden backdrop-blur-xl">
                            <div className="overflow-x-auto">
                                <table className="w-full text-left text-sm text-slate-300">
                                    <thead className="bg-white/5 text-xs text-slate-400 uppercase tracking-wider border-b border-white/10">
                                        <tr>
                                            <th className="px-6 py-4">Food Item</th>
                                            <th className="px-6 py-4">Quantity</th>
                                            <th className="px-6 py-4">Restaurant Partner</th>
                                            <th className="px-6 py-4">Volunteer Partner</th>
                                            <th className="px-6 py-4">Delivery Destination</th>
                                            <th className="px-6 py-4">Date Completed</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-white/5">
                                        {history.completed_history.map((item, i) => (
                                            <tr key={i} className="hover:bg-white/[0.02] transition-colors">
                                                <td className="px-6 py-4 font-bold text-white">{item.food_name} <span className="text-xs font-normal text-slate-400 block">{item.food_type}</span></td>
                                                <td className="px-6 py-4 font-bold text-cyan-400">{item.quantity} kg</td>
                                                <td className="px-6 py-4 font-medium text-white">{item.restaurant_name}</td>
                                                <td className="px-6 py-4 text-emerald-400">{item.volunteer_name}</td>
                                                <td className="px-6 py-4 text-xs max-w-xs truncate">{item.destination_address}</td>
                                                <td className="px-6 py-4 text-xs text-slate-400">
                                                    {new Date(item.completed_at).toLocaleDateString()}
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

export default CompletedClaims;
