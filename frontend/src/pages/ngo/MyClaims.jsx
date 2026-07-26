import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getMyClaims } from "../../api/claimApi";
import { getUsersByRole } from "../../api/userApi";
import { assignVolunteer, createDelivery } from "../../api/deliveryApi";
import { motion } from "framer-motion";
import { ClipboardList, Loader2, Inbox, Utensils, Package, MapPin, Truck, UserCheck, CheckCircle2, Navigation, Lock } from "lucide-react";

const MyClaims = () => {
    const navigate = useNavigate();
    const [claims, setClaims] = useState([]);
    const [volunteers, setVolunteers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [assigningId, setAssigningId] = useState(null);
    const [selectedVolunteers, setSelectedVolunteers] = useState({});

    useEffect(() => {
        fetchInitialData();
    }, []);

    const fetchInitialData = async () => {
        try {
            const [claimsData, volsData] = await Promise.all([
                getMyClaims(),
                getUsersByRole("VOLUNTEER")
            ]);
            
            setClaims(claimsData || []);
            setVolunteers(volsData || []);
        } catch (err) {
            console.error("Error fetching data:", err);
        } finally {
            setLoading(false);
        }
    };

    const handleAssignVolunteer = async (claim) => {
        const volId = selectedVolunteers[claim.id];
        if (!volId) return;

        setAssigningId(claim.id);
        try {
            if (claim.delivery?.id) {
                await assignVolunteer(claim.delivery.id, { volunteer_id: Number(volId) });
            } else {
                await createDelivery({ claim_id: claim.id, volunteer_id: Number(volId) });
            }
            await fetchInitialData();
        } catch (err) {
            console.error("Assignment failed:", err);
            alert("Failed to assign volunteer.");
        } finally {
            setAssigningId(null);
        }
    };

    if (loading) {
        return (
            <div className="min-h-[calc(100vh-73px)] bg-[#050B14] flex flex-col items-center justify-center relative overflow-hidden">
                <Loader2 size={48} className="animate-spin text-cyan-500 mb-4 relative z-10" />
                <h2 className="text-xl font-medium text-slate-300 relative z-10">Loading your claims...</h2>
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
                <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-4 mb-10">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-500 flex items-center justify-center shadow-[0_0_20px_rgba(6,182,212,0.3)]">
                        <ClipboardList className="text-white" size={24} />
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold text-white tracking-tight">My Active Claims</h1>
                        <p className="text-slate-400 text-sm mt-1">Assign volunteers and track real-time delivery progress.</p>
                    </div>
                </motion.div>

                {claims.length === 0 ? (
                    <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="w-full rounded-[2rem] border border-white/10 bg-[#0A1120]/60 backdrop-blur-xl p-12 text-center shadow-xl flex flex-col items-center justify-center min-h-[40vh]">
                        <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-6">
                            <Inbox size={32} className="text-slate-500" />
                        </div>
                        <h3 className="text-xl font-bold text-white mb-2">No claims active</h3>
                        <p className="text-slate-400 max-w-sm mx-auto">You haven't claimed any donations yet.</p>
                    </motion.div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {claims.map((claim) => {
                            const isCompleted = claim.status === "COMPLETED" || claim.delivery?.status === "DELIVERED";
                            
                            return (
                                <motion.div key={claim.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-[#0A1120]/80 rounded-[2rem] border border-white/10 p-6 backdrop-blur-xl hover:border-cyan-500/30 transition-all">
                                    
                                    <div className="flex justify-between items-start mb-6">
                                        <h3 className="text-xl font-bold text-white">{claim.donation?.food_name || `Claim #${claim.id}`}</h3>
                                        <span className={`px-3 py-1 rounded-full text-xs font-bold tracking-wider border ${
                                            isCompleted ? "bg-green-500/20 text-green-400 border-green-500/20" : "bg-cyan-500/20 text-cyan-400 border-cyan-500/20"
                                        }`}>
                                            {isCompleted ? "COMPLETED" : claim.status}
                                        </span>
                                    </div>

                                    {/* Real Claim Details */}
                                    <div className="grid grid-cols-2 gap-4 mb-6">
                                        <div className="bg-white/5 rounded-xl p-4 border border-white/5">
                                            <div className="flex items-center gap-2 text-slate-400 text-xs mb-1"><Utensils size={14} /> Food Type</div>
                                            <div className="text-white font-medium text-sm truncate">{claim.donation?.food_type || "General"}</div>
                                        </div>
                                        <div className="bg-white/5 rounded-xl p-4 border border-white/5">
                                            <div className="flex items-center gap-2 text-slate-400 text-xs mb-1"><Package size={14} /> Quantity</div>
                                            <div className="text-white font-medium text-sm">{claim.donation?.quantity || 0} kg</div>
                                        </div>
                                        <div className="col-span-2 bg-white/5 rounded-xl p-4 border border-white/5">
                                            <div className="flex items-center gap-2 text-slate-400 text-xs mb-1"><MapPin size={14} /> Pickup Address</div>
                                            <div className="text-white font-medium text-sm">{claim.donation?.pickup_address || claim.donation?.location || "Pending"}</div>
                                        </div>
                                    </div>

                                    {/* Delivery Management & Lock Logic */}
                                    <div className="border-t border-white/10 pt-6">
                                        <div className="flex items-center justify-between mb-4">
                                            <h4 className="text-sm font-bold text-slate-300 flex items-center gap-2">
                                                <Truck size={18} className="text-cyan-400" /> 
                                                Delivery Partner Status
                                            </h4>
                                            {isCompleted && (
                                                <span className="flex items-center gap-1 text-xs text-slate-400 bg-white/5 px-2.5 py-1 rounded-md border border-white/10">
                                                    <Lock size={12} className="text-amber-400" /> Locked
                                                </span>
                                            )}
                                        </div>

                                        {isCompleted ? (
                                            <div className="space-y-3">
                                                <div className="text-center py-3 text-xs font-bold text-green-400 bg-green-500/10 rounded-xl border border-green-500/20 flex items-center justify-center gap-2">
                                                    <CheckCircle2 size={16} /> Delivery Completed Successfully
                                                </div>
                                            </div>
                                        ) : !claim.delivery?.volunteer_id ? (
                                            <div className="flex flex-col sm:flex-row gap-3">
                                                <select 
                                                    className="flex-1 bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:border-cyan-500/50 appearance-none [&>option]:bg-[#0A1120]"
                                                    value={selectedVolunteers[claim.id] || ""}
                                                    onChange={(e) => setSelectedVolunteers({...selectedVolunteers, [claim.id]: e.target.value})}
                                                >
                                                    <option value="" disabled>Select available volunteer...</option>
                                                    {volunteers.map(v => (
                                                        <option key={v.id} value={v.id}>{v.name} ({v.email})</option>
                                                    ))}
                                                </select>
                                                <button 
                                                    onClick={() => handleAssignVolunteer(claim)}
                                                    disabled={!selectedVolunteers[claim.id] || assigningId === claim.id}
                                                    className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 text-white text-sm font-bold hover:scale-[1.02] disabled:opacity-50 transition-all"
                                                >
                                                    {assigningId === claim.id ? <Loader2 size={16} className="animate-spin" /> : <UserCheck size={16} />}
                                                    Assign
                                                </button>
                                            </div>
                                        ) : (
                                            <div className="space-y-4">
                                                <div className="flex items-center justify-between bg-white/5 border border-white/10 p-3 rounded-xl text-sm">
                                                    <span className="text-slate-400">Delivery State:</span>
                                                    <span className="text-cyan-400 font-semibold">{claim.delivery.status}</span>
                                                </div>

                                                {["ACCEPTED", "PICKED_UP", "ON_THE_WAY", "IN_TRANSIT"].includes(claim.delivery.status) ? (
                                                    <button
                                                        onClick={() => navigate(`/ngo/tracking/${claim.delivery.id}`)}
                                                        className="w-full py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all flex items-center justify-center gap-2 text-sm"
                                                    >
                                                        <Navigation size={16} /> Open Live Tracking Map
                                                    </button>
                                                ) : (
                                                    <button 
                                                        disabled 
                                                        className="w-full py-3 rounded-xl bg-white/5 border border-white/10 text-slate-500 text-sm font-medium cursor-not-allowed"
                                                    >
                                                        Requested - Waiting for Volunteer Acceptance
                                                    </button>
                                                )}
                                            </div>
                                        )}
                                    </div>

                                </motion.div>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
};

export default MyClaims;