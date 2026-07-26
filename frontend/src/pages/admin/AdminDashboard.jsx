import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Users, Activity, Settings } from "lucide-react";

const AdminDashboard = () => {
    return (
        <div className="min-h-screen bg-[#050B14] text-slate-200 relative overflow-hidden pb-20">
            {/* Background */}
            <div className="absolute inset-0 z-0 pointer-events-none fixed">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
                <div className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] bg-emerald-500/10 blur-[120px] rounded-full mix-blend-screen" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] bg-cyan-500/10 blur-[120px] rounded-full mix-blend-screen" />
            </div>

            <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-16 relative z-10">
                <motion.div 
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="mb-12"
                >
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-purple-500 to-indigo-500 flex items-center justify-center shadow-[0_0_20px_rgba(168,85,247,0.3)] mb-6">
                        <ShieldCheck className="text-white" size={32} />
                    </div>
                    <h1 className="text-4xl lg:text-5xl font-bold text-white tracking-tight mb-3">
                        Admin Dashboard
                    </h1>
                    <p className="text-lg text-slate-400">
                        Manage users, platform health, and system analytics.
                    </p>
                </motion.div>

                {/* Placeholder Admin Modules */}
                <div className="grid md:grid-cols-3 gap-6">
                    {[
                        { title: "User Management", desc: "Approve NGOs and manage platform access.", icon: Users },
                        { title: "System Analytics", desc: "View global waste reduction metrics.", icon: Activity },
                        { title: "Settings", desc: "Configure ML thresholds and platform variables.", icon: Settings }
                    ].map((item, idx) => {
                        const Icon = item.icon;
                        return (
                            <motion.div 
                                key={item.title}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                className="bg-white/5 border border-white/10 rounded-[2rem] p-8 backdrop-blur-xl hover:bg-white/10 transition-all cursor-pointer"
                            >
                                <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-5">
                                    <Icon className="text-purple-400" size={24} />
                                </div>
                                <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                                <p className="text-slate-400 text-sm">{item.desc}</p>
                            </motion.div>
                        )
                    })}
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;