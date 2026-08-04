import React, { useEffect, useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getDelivery } from "../../api/deliveryApi";
import { createTrackingSocket } from "../../websocket";
import TrackingMap from "../../components/delivery/TrackingMap";
import { motion } from "framer-motion";
import { ArrowLeft, MapPin, Loader2, CheckCircle2 } from "lucide-react";

const LiveTracking = () => {
    const { deliveryId } = useParams();
    const navigate = useNavigate();
    const [delivery, setDelivery] = useState(null);
    const [loading, setLoading] = useState(true);
    const [coords, setCoords] = useState({ latitude: null, longitude: null });
    const socketRef = useRef(null);

    useEffect(() => {
        fetchDeliveryDetails();
        
        // Open WebSocket connection for this delivery
        const socket = createTrackingSocket(deliveryId, (data) => {
            setCoords({
                latitude: data.lat || data.latitude || data.current_lat,
                longitude: data.lng || data.longitude || data.current_lng
            });
            if (data.status) {
                setDelivery(prev => ({ ...prev, status: data.status }));
            }
        });
        socketRef.current = socket;

        return () => {
            if (socketRef.current) socketRef.current.close();
        };
    }, [deliveryId]);

    const fetchDeliveryDetails = async () => {
        try {
            const data = await getDelivery(deliveryId);
            setDelivery(data);
            setCoords({
                latitude: data.current_lat,
                longitude: data.current_lng
            });
        } catch (err) {
            console.error("Failed to load delivery info", err);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-[#050B14] flex items-center justify-center">
                <Loader2 size={40} className="animate-spin text-cyan-500" />
            </div>
        );
    }

    return (
        <div className="min-h-[calc(100vh-73px)] bg-[#050B14] text-slate-200 p-6 lg:p-10">
            <div className="max-w-5xl mx-auto">
                <button 
                    onClick={() => navigate("/ngo/my-claims")}
                    className="flex items-center gap-2 text-slate-400 hover:text-white mb-6 transition-colors"
                >
                    <ArrowLeft size={18} /> Back to My Claims
                </button>

                <div className="bg-[#0A1120] border border-white/10 rounded-[2rem] p-8 backdrop-blur-xl shadow-2xl">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
                        <div>
                            <h1 className="text-3xl font-bold text-white mb-1">Live Delivery Tracking</h1>
                            <p className="text-slate-400 text-sm">Delivery ID: #{deliveryId}</p>
                        </div>
                        <span className={`px-4 py-1.5 rounded-full text-xs font-bold tracking-wider ${
                            delivery?.status === "COMPLETED" || delivery?.status === "DELIVERED"
                            ? "bg-green-500/20 text-green-400 border border-green-500/20"
                            : "bg-cyan-500/20 text-cyan-400 border border-cyan-500/20 animate-pulse"
                        }`}>
                            Status: {delivery?.status}
                        </span>
                    </div>

                    <div className="rounded-2xl overflow-hidden border border-white/10 relative">
                        <TrackingMap 
                            latitude={coords.latitude} 
                            longitude={coords.longitude} 
                            destLatitude={delivery?.dest_lat || delivery?.claim?.donation?.latitude}
                            destLongitude={delivery?.dest_lng || delivery?.claim?.donation?.longitude}
                            destinationAddress={delivery?.destination_address || delivery?.claim?.donation?.pickup_address}
                        />
                    </div>

                    {delivery?.status === "COMPLETED" || delivery?.status === "DELIVERED" ? (
                        <div className="mt-6 p-4 rounded-xl bg-green-500/10 border border-green-500/20 text-green-400 flex items-center gap-3">
                            <CheckCircle2 size={20} />
                            <span>This delivery has been successfully completed! Live tracking session ended.</span>
                        </div>
                    ) : (
                        <div className="mt-6 text-sm text-slate-400 flex items-center gap-2">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
                            </span>
                            Listening for live volunteer GPS updates via secure WebSocket...
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default LiveTracking;