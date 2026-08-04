import React, { useEffect, useState } from "react";
import { getAvailableDonations } from "../../api/donationApi";
import { createClaim } from "../../api/claimApi";
import { motion } from "framer-motion";
import { Search, Loader2, Info, CheckCircle2 } from "lucide-react";
import DonationCard from "../../components/donation/DonationCard";

const Claims = () => {
    const [donations, setDonations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState("");

    useEffect(() => {
        loadDonations();
    }, []);

    const loadDonations = async () => {
        try {
            // FIX: Removed the double .data extraction
            const data = await getAvailableDonations();
            setDonations(data || []);
        } catch (err) {
            console.log(err);
        } finally {
            setLoading(false);
        }
    };

    const handleClaim = async (donationId) => {
        try {
            await createClaim({ donation_id: donationId });
            setMessage("Donation claimed successfully! Redirecting to My Claims...");
            loadDonations();
            setTimeout(() => {
                setMessage("");
            }, 3000); 
        } catch (err) {
            console.error("Claim error:", err.response?.data || err);
            const detailMsg = err.response?.data?.detail;
            setMessage(detailMsg || "Unable to claim donation. It might already be claimed.");
        }
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.4 } }
    };

    if (loading) {
        return (
            <div className="min-h-[calc(100vh-73px)] bg-[#050B14] flex flex-col items-center justify-center relative overflow-hidden">
                <Loader2 size={48} className="animate-spin text-cyan-500 mb-4 relative z-10" />
                <h2 className="text-xl font-medium text-slate-300 relative z-10">Loading available donations...</h2>
            </div>
        );
    }

    return (
        <div className="min-h-[calc(100vh-73px)] bg-[#050B14] text-slate-200 relative overflow-hidden pb-20">
            <div className="absolute inset-0 z-0 pointer-events-none fixed">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
                <div className="absolute top-[20%] left-[-10%] w-[40vw] h-[40vw] bg-emerald-500/10 blur-[120px] rounded-full mix-blend-screen" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] bg-cyan-500/10 blur-[120px] rounded-full mix-blend-screen" />
            </div>

            <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-12 relative z-10">
                <motion.div 
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-4 mb-10"
                >
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-500 flex items-center justify-center shadow-[0_0_20px_rgba(6,182,212,0.3)]">
                        <Search className="text-white" size={24} />
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold text-white tracking-tight">Available Donations</h1>
                        <p className="text-slate-400 text-sm mt-1">Claim surplus food from local restaurants.</p>
                    </div>
                </motion.div>

                {message && (
                    <motion.div 
                        initial={{ opacity: 0, y: -10 }} 
                        animate={{ opacity: 1, y: 0 }} 
                        className={`p-4 rounded-xl text-sm mb-8 flex items-start gap-3 ${
                            message.includes("success") 
                            ? "bg-emerald-500/10 border border-emerald-500/20 text-emerald-400"
                            : "bg-red-500/10 border border-red-500/20 text-red-400"
                        }`}
                    >
                        <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
                        <p>{message}</p>
                    </motion.div>
                )}

                {donations.length === 0 ? (
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="w-full rounded-[2rem] border border-white/10 bg-[#0A1120]/60 backdrop-blur-xl p-12 text-center shadow-xl flex flex-col items-center justify-center min-h-[40vh]"
                    >
                        <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-6">
                            <Info size={32} className="text-slate-500" />
                        </div>
                        <h3 className="text-xl font-bold text-white mb-2">No donations right now</h3>
                        <p className="text-slate-400 max-w-sm mx-auto">
                            There are currently no available donations in your area. Check back later!
                        </p>
                    </motion.div>
                ) : (
                    <motion.div 
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                    >
                        {donations.map((donation) => (
                            <motion.div key={donation.id} variants={itemVariants}>
                                <DonationCard 
                                    donation={donation} 
                                    action={
                                        <button
                                            onClick={() => handleClaim(donation.id)}
                                            className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] hover:scale-[1.02] transition-all"
                                        >
                                            Claim Donation
                                        </button>
                                    }
                                />
                            </motion.div>
                        ))}
                    </motion.div>
                )}
            </div>
        </div>
    );
};

export default Claims;