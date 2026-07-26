import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { motion } from "framer-motion";
import { HeartHandshake, Search, ClipboardList, ArrowRight } from "lucide-react";

const NGODashboard = () => {
    const { user } = useAuth();

    // Animation variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.15 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
    };

    return (
        <div className="min-h-screen bg-[#050B14] text-slate-200 relative overflow-hidden selection:bg-emerald-500/30 selection:text-emerald-200 pb-20">
            
            {/* Dynamic Background */}
            <div className="absolute inset-0 z-0 pointer-events-none fixed">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
                <div className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] bg-emerald-500/10 blur-[120px] rounded-full mix-blend-screen" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] bg-cyan-500/10 blur-[120px] rounded-full mix-blend-screen" />
            </div>

            <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-16 relative z-10">
                {/* Header Section */}
                <motion.div 
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="mb-16"
                >
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-emerald-500 to-cyan-400 flex items-center justify-center shadow-[0_0_20px_rgba(16,185,129,0.3)] mb-6">
                        <HeartHandshake className="text-white" size={32} />
                    </div>
                    <h1 className="text-4xl lg:text-5xl font-bold text-white tracking-tight mb-3">
                        NGO Dashboard
                    </h1>
                    <p className="text-lg text-slate-400">
                        Welcome back, <span className="text-emerald-400 font-medium">{user?.name || "Partner"}</span>
                    </p>
                </motion.div>

                {/* Dashboard Cards Grid */}
                <motion.div 
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="grid md:grid-cols-2 gap-6 lg:gap-8"
                >
                    {/* Available Donations Card */}
                    <motion.div variants={itemVariants}>
                        <div className="group relative h-full rounded-[2rem] bg-gradient-to-b from-white/10 to-transparent p-px transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_40px_-10px_rgba(16,185,129,0.2)]">
                            <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-b from-emerald-500/0 to-emerald-500/0 group-hover:from-emerald-500/10 transition-colors duration-500" />
                            <div className="relative h-full flex flex-col rounded-[31px] bg-[#0A1120] backdrop-blur-xl p-8 lg:p-10 border border-white/5">
                                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:bg-emerald-500/20 group-hover:border-emerald-500/30 transition-all duration-300">
                                    <Search className="text-emerald-400" size={28} />
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-3">
                                    Available Donations
                                </h3>
                                <p className="text-slate-400 leading-relaxed mb-8 flex-grow">
                                    Browse and find surplus food donations posted by local restaurants that are ready to be rescued.
                                </p>
                                <Link 
                                    to="/ngo/claims"
                                    className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 text-white font-semibold shadow-[0_0_15px_rgba(16,185,129,0.3)] hover:shadow-[0_0_25px_rgba(16,185,129,0.5)] transition-all duration-300"
                                >
                                    Find Food
                                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                                </Link>
                            </div>
                        </div>
                    </motion.div>

                    {/* My Claims Card */}
                    <motion.div variants={itemVariants}>
                        <div className="group relative h-full rounded-[2rem] bg-gradient-to-b from-white/10 to-transparent p-px transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_40px_-10px_rgba(6,182,212,0.2)]">
                            <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-b from-cyan-500/0 to-cyan-500/0 group-hover:from-cyan-500/10 transition-colors duration-500" />
                            <div className="relative h-full flex flex-col rounded-[31px] bg-[#0A1120] backdrop-blur-xl p-8 lg:p-10 border border-white/5">
                                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:bg-cyan-500/20 group-hover:border-cyan-500/30 transition-all duration-300">
                                    <ClipboardList className="text-cyan-400" size={28} />
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-3">
                                    My Claims
                                </h3>
                                <p className="text-slate-400 leading-relaxed mb-8 flex-grow">
                                    Track the donations your organization has claimed, monitor volunteer assignments, and view delivery statuses.
                                </p>
                                <Link 
                                    to="/ngo/my-claims"
                                    className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white font-semibold hover:bg-white/10 hover:border-white/20 transition-all duration-300"
                                >
                                    View Active Claims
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

export default NGODashboard;