import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { getCompletedDeliveries15Days } from "../../api/deliveryApi";
import { motion } from "framer-motion";
import { Bike, Map, PackageCheck, ArrowRight, Award, Package, Utensils, Leaf, CheckCircle2 } from "lucide-react";

const VolunteerDashboard = () => {
    const { user } = useAuth();
    const [deliveries, setDeliveries] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchCompletedStats();
        const interval = setInterval(fetchCompletedStats, 3000);
        window.addEventListener("focus", fetchCompletedStats);
        return () => {
            clearInterval(interval);
            window.removeEventListener("focus", fetchCompletedStats);
        };
    }, []);

    const fetchCompletedStats = async () => {
        try {
            const data = await getCompletedDeliveries15Days();
            setDeliveries(data || []);
        } catch (err) {
            console.error("Failed to fetch volunteer stats:", err);
        } finally {
            setLoading(false);
        }
    };

    const completedCount = deliveries.length;
    const totalFoodKg = deliveries.reduce((acc, d) => acc + (d.claim?.donation?.quantity || 0), 0);
    const mealsServed = Math.round(totalFoodKg * 2);
    const co2SavedKg = (totalFoodKg * 2.5).toFixed(1);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
    };

    return (
        <div className="min-h-screen bg-[#050B14] text-slate-200 relative overflow-hidden pb-20">
            {/* Dynamic Background */}
            <div className="absolute inset-0 z-0 pointer-events-none fixed">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
                <div className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] bg-orange-500/10 blur-[120px] rounded-full mix-blend-screen" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] bg-rose-500/10 blur-[120px] rounded-full mix-blend-screen" />
            </div>

            <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-16 relative z-10">
                <motion.div 
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="mb-12"
                >
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-orange-500 to-rose-500 flex items-center justify-center shadow-[0_0_20px_rgba(249,115,22,0.3)] mb-6">
                        <Bike className="text-white" size={32} />
                    </div>
                    <h1 className="text-4xl lg:text-5xl font-bold text-white tracking-tight mb-3">
                        Volunteer Dashboard
                    </h1>
                    <p className="text-lg text-slate-400">
                        Welcome back, <span className="text-orange-400 font-medium">{user?.name || "Hero"}</span>
                    </p>
                </motion.div>

                {/* Live Stats Impact Row */}
                <motion.div 
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12"
                >
                    <div className="bg-[#0A1120]/80 border border-white/10 p-6 rounded-2xl backdrop-blur-xl">
                        <div className="flex items-center gap-3 text-orange-400 mb-2">
                            <Award size={20} />
                            <span className="text-xs font-bold uppercase tracking-wider">Completed (15 Days)</span>
                        </div>
                        <h3 className="text-3xl font-extrabold text-white">{completedCount}</h3>
                    </div>

                    <div className="bg-[#0A1120]/80 border border-white/10 p-6 rounded-2xl backdrop-blur-xl">
                        <div className="flex items-center gap-3 text-emerald-400 mb-2">
                            <Package size={20} />
                            <span className="text-xs font-bold uppercase tracking-wider">Food Delivered</span>
                        </div>
                        <h3 className="text-3xl font-extrabold text-white">{totalFoodKg.toFixed(1)} <span className="text-lg font-normal text-slate-400">kg</span></h3>
                    </div>

                    <div className="bg-[#0A1120]/80 border border-white/10 p-6 rounded-2xl backdrop-blur-xl">
                        <div className="flex items-center gap-3 text-amber-400 mb-2">
                            <Utensils size={20} />
                            <span className="text-xs font-bold uppercase tracking-wider">Meals Provided</span>
                        </div>
                        <h3 className="text-3xl font-extrabold text-white">~{mealsServed}</h3>
                    </div>

                    <div className="bg-[#0A1120]/80 border border-white/10 p-6 rounded-2xl backdrop-blur-xl">
                        <div className="flex items-center gap-3 text-teal-400 mb-2">
                            <Leaf size={20} />
                            <span className="text-xs font-bold uppercase tracking-wider">CO₂ Offset</span>
                        </div>
                        <h3 className="text-3xl font-extrabold text-white">{co2SavedKg} <span className="text-lg font-normal text-slate-400">kg</span></h3>
                    </div>
                </motion.div>

                {/* Dashboard Action Cards */}
                <motion.div 
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="grid md:grid-cols-2 gap-6 lg:gap-8"
                >
                    {/* My Deliveries */}
                    <motion.div variants={itemVariants}>
                        <div className="group relative h-full rounded-[2rem] bg-gradient-to-b from-white/10 to-transparent p-px transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_40px_-10px_rgba(249,115,22,0.2)]">
                            <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-b from-orange-500/0 to-orange-500/0 group-hover:from-orange-500/10 transition-colors duration-500" />
                            <div className="relative h-full flex flex-col rounded-[31px] bg-[#0A1120] backdrop-blur-xl p-8 lg:p-10 border border-white/5">
                                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:bg-orange-500/20 group-hover:border-orange-500/30 transition-all duration-300">
                                    <PackageCheck className="text-orange-400" size={28} />
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-3">Assigned Deliveries</h3>
                                <p className="text-slate-400 leading-relaxed mb-8 flex-grow">
                                    View assigned food pickups, accept/reject requests, and update live location statuses.
                                </p>
                                <Link 
                                    to="/volunteer/deliveries"
                                    className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3.5 rounded-xl bg-gradient-to-r from-orange-500 to-rose-500 text-white font-semibold shadow-[0_0_15px_rgba(249,115,22,0.3)] hover:shadow-[0_0_25px_rgba(249,115,22,0.5)] transition-all duration-300"
                                >
                                    View Deliveries
                                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                                </Link>
                            </div>
                        </div>
                    </motion.div>

                    {/* Completed History */}
                    <motion.div variants={itemVariants}>
                        <div className="group relative h-full rounded-[2rem] bg-gradient-to-b from-white/10 to-transparent p-px transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_40px_-10px_rgba(244,63,94,0.2)]">
                            <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-b from-rose-500/0 to-rose-500/0 group-hover:from-rose-500/10 transition-colors duration-500" />
                            <div className="relative h-full flex flex-col rounded-[31px] bg-[#0A1120] backdrop-blur-xl p-8 lg:p-10 border border-white/5">
                                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:bg-rose-500/20 group-hover:border-rose-500/30 transition-all duration-300">
                                    <CheckCircle2 className="text-rose-400" size={28} />
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-3">Completed Deliveries (15 Days)</h3>
                                <p className="text-slate-400 leading-relaxed mb-8 flex-grow">
                                    Inspect your verified delivery log, destination addresses, and total food delivered over the last 15 days.
                                </p>
                                <Link 
                                    to="/volunteer/completed-deliveries"
                                    className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white font-semibold hover:bg-white/10 hover:border-white/20 transition-all duration-300"
                                >
                                    View History Log
                                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform opacity-70" />
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>

            </div>
        </div>
    );
};

export default VolunteerDashboard;