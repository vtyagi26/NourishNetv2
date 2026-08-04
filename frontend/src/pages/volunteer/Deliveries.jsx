import React, { useEffect, useState } from "react";
import { getMyDeliveries, updateLocation, acceptDelivery, rejectDelivery, completeDelivery } from "../../api/deliveryApi";
import DeliveryCard from "../../components/delivery/DeliveryCard";
import TrackingMap from "../../components/delivery/TrackingMap";
import { motion } from "framer-motion";
import { Truck, Loader2, Inbox, Navigation, CheckCircle, Lock } from "lucide-react";

const Deliveries = () => {
    const [deliveries, setDeliveries] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeTracking, setActiveTracking] = useState({});
    const [liveCoords, setLiveCoords] = useState({});

    // Check if volunteer is currently on an active mission
    const hasActiveMission = deliveries.some(d => ["ON_THE_WAY", "IN_TRANSIT", "PICKED_UP"].includes(d.status));

    useEffect(() => {
        fetchDeliveries();

        const interval = setInterval(() => {
            fetchDeliveries(true);
        }, 3000);

        const handleFocus = () => fetchDeliveries(true);
        window.addEventListener("focus", handleFocus);

        return () => {
            clearInterval(interval);
            window.removeEventListener("focus", handleFocus);
            Object.values(activeTracking).forEach(watchId => navigator.geolocation.clearWatch(watchId));
        };
    }, []);

    const fetchDeliveries = async (isBackground = false) => {
        try {
            const data = await getMyDeliveries();
            setDeliveries(data || []);
        } catch (err) {
            console.error(err);
        } finally {
            if (!isBackground) setLoading(false);
        }
    };

    const handleAccept = async (id) => {
        try {
            await acceptDelivery(id);
            fetchDeliveries();
        } catch (err) { console.error("Accept failed:", err); }
    };

    const handleReject = async (id) => {
        try {
            await rejectDelivery(id);
            fetchDeliveries();
        } catch (err) { console.error("Reject failed:", err); }
    };

    const handleComplete = async (id) => {
        try {
            if (activeTracking[id]) {
                navigator.geolocation.clearWatch(activeTracking[id]);
            }
            await completeDelivery(id);
            fetchDeliveries();
        } catch (err) { console.error("Complete failed:", err); }
    };

    const toggleTracking = (deliveryId) => {
        if (activeTracking[deliveryId]) {
            navigator.geolocation.clearWatch(activeTracking[deliveryId]);
            const newTracking = { ...activeTracking };
            delete newTracking[deliveryId];
            setActiveTracking(newTracking);
        } else {
            if (!("geolocation" in navigator)) {
                alert("Geolocation is not supported by your browser");
                return;
            }

            const watchId = navigator.geolocation.watchPosition(
                async (position) => {
                    const { latitude, longitude } = position.coords;
                    setLiveCoords(prev => ({
                        ...prev,
                        [deliveryId]: { latitude, longitude }
                    }));

                    try {
                        await updateLocation(deliveryId, { 
                            current_lat: latitude, 
                            current_lng: longitude 
                        });
                    } catch (err) {
                        console.error("Failed to sync location:", err);
                    }
                },
                (error) => { console.error("GPS Error:", error); },
                { enableHighAccuracy: true, maximumAge: 10000, timeout: 5000 }
            );

            setActiveTracking(prev => ({ ...prev, [deliveryId]: watchId }));
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-[#050B14] flex flex-col items-center justify-center relative overflow-hidden">
                <Loader2 size={48} className="animate-spin text-orange-500 mb-4 relative z-10" />
                <h2 className="text-xl font-medium text-slate-300 relative z-10">Loading deliveries...</h2>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#050B14] text-slate-200 relative overflow-hidden pb-20">
            <div className="absolute inset-0 z-0 pointer-events-none fixed">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
                <div className="absolute top-[20%] left-[-10%] w-[40vw] h-[40vw] bg-orange-500/10 blur-[120px] rounded-full mix-blend-screen" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] bg-rose-500/10 blur-[120px] rounded-full mix-blend-screen" />
            </div>

            <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-12 relative z-10">
                <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-4 mb-10">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-orange-500 to-rose-500 flex items-center justify-center shadow-[0_0_20px_rgba(249,115,22,0.3)]">
                        <Truck className="text-white" size={24} />
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold text-white tracking-tight">Assigned Deliveries</h1>
                        <p className="text-slate-400 text-sm mt-1">Accept requests, share live location, and complete deliveries.</p>
                    </div>
                </motion.div>

                {deliveries.length === 0 ? (
                    <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="w-full rounded-[2rem] border border-white/10 bg-[#0A1120]/60 backdrop-blur-xl p-12 text-center shadow-xl flex flex-col items-center justify-center min-h-[40vh]">
                        <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-6">
                            <Inbox size={32} className="text-slate-500" />
                        </div>
                        <h3 className="text-xl font-bold text-white mb-2">No deliveries assigned</h3>
                        <p className="text-slate-400 max-w-sm mx-auto">You currently have no active assignments.</p>
                    </motion.div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {deliveries.map((delivery) => {
                            const isTracking = !!activeTracking[delivery.id];
                            const lat = liveCoords[delivery.id]?.latitude || delivery.current_lat;
                            const lng = liveCoords[delivery.id]?.longitude || delivery.current_lng;
                            const isPending = delivery.status === "ASSIGNED";
                            const isCompleted = ["COMPLETED", "DELIVERED"].includes(delivery.status);

                            return (
                                <motion.div key={delivery.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-[#0A1120]/80 rounded-[2rem] border border-white/10 p-6 backdrop-blur-xl">
                                    <DeliveryCard delivery={delivery} />
                                    
                                    <div className="mt-6">
                                        {isPending ? (
                                            hasActiveMission ? (
                                                <div className="flex flex-col gap-2">
                                                    <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-semibold flex items-center justify-center gap-2">
                                                        <Lock size={14} /> Finish active delivery mission first before accepting
                                                    </div>
                                                    <button 
                                                        onClick={() => handleReject(delivery.id)}
                                                        className="w-full py-2.5 rounded-xl bg-red-500/20 border border-red-500/30 text-red-400 font-bold hover:bg-red-500/30 transition-all text-xs"
                                                    >
                                                        Decline Request
                                                    </button>
                                                </div>
                                            ) : (
                                                <div className="flex gap-3">
                                                    <button 
                                                        onClick={() => handleAccept(delivery.id)}
                                                        className="flex-1 py-3.5 rounded-xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 font-bold hover:bg-emerald-500/30 transition-all text-sm"
                                                    >
                                                        Accept Request
                                                    </button>
                                                    <button 
                                                        onClick={() => handleReject(delivery.id)}
                                                        className="flex-1 py-3.5 rounded-xl bg-red-500/20 border border-red-500/30 text-red-400 font-bold hover:bg-red-500/30 transition-all text-sm"
                                                    >
                                                        Reject
                                                    </button>
                                                </div>
                                            )
                                        ) : isCompleted ? (
                                            <div className="p-3.5 rounded-xl bg-green-500/10 text-green-400 text-center font-bold border border-green-500/20 flex items-center justify-center gap-2 text-sm">
                                                <CheckCircle size={18} /> Delivery Completed
                                            </div>
                                        ) : (
                                            <div className="space-y-4">
                                                <button 
                                                    onClick={() => toggleTracking(delivery.id)}
                                                    className={`w-full py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${
                                                        isTracking 
                                                        ? "bg-red-500/20 text-red-400 border border-red-500/30" 
                                                        : "bg-gradient-to-r from-orange-500 to-rose-500 text-white shadow-[0_0_20px_rgba(249,115,22,0.3)]"
                                                    }`}
                                                >
                                                    {isTracking ? "Pause GPS Sharing" : <><Navigation size={18} /> Start Live Tracking</>}
                                                </button>

                                                <button 
                                                    onClick={() => handleComplete(delivery.id)}
                                                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold hover:opacity-90 transition-all text-sm shadow-[0_0_20px_rgba(16,185,129,0.2)]"
                                                >
                                                    Mark as Completed
                                                </button>

                                                {(isTracking || lat) && (
                                                    <div className="border border-white/10 rounded-xl overflow-hidden mt-4 relative">
                                                        <TrackingMap 
                                                            latitude={lat} 
                                                            longitude={lng} 
                                                            destLatitude={delivery.dest_lat || delivery.claim?.donation?.latitude}
                                                            destLongitude={delivery.dest_lng || delivery.claim?.donation?.longitude}
                                                            destinationAddress={delivery.destination_address || delivery.claim?.donation?.pickup_address}
                                                        />
                                                    </div>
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

export default Deliveries;