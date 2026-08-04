import React from "react";
import { Clock, AlertTriangle } from "lucide-react";

function DonationCard({ donation, action }) {
    const getUrgency = (expiryTime) => {
        if (!expiryTime) return null;
        const diffMs = new Date(expiryTime) - new Date();
        const diffHours = diffMs / (1000 * 60 * 60);

        if (diffMs <= 0) {
            return { level: "EXPIRED", text: "Expired", badgeClass: "bg-red-500/20 text-red-400 border-red-500/30", borderClass: "border-red-500/30" };
        } else if (diffHours < 3) {
            const mins = Math.max(1, Math.round(diffMs / (1000 * 60)));
            return { level: "CRITICAL", text: `Critical: ${mins}m left`, badgeClass: "bg-red-500/30 text-red-300 border-red-500/50 animate-pulse", borderClass: "border-red-500/50 shadow-[0_0_15px_rgba(239,68,68,0.2)]" };
        } else if (diffHours < 6) {
            const hrs = Math.round(diffHours);
            return { level: "URGENT", text: `Urgent: ~${hrs}h left`, badgeClass: "bg-amber-500/20 text-amber-300 border-amber-500/30", borderClass: "border-amber-500/30" };
        } else {
            const hrs = Math.round(diffHours);
            return { level: "STABLE", text: `~${hrs}h remaining`, badgeClass: "bg-emerald-500/20 text-emerald-300 border-emerald-500/20", borderClass: "border-white/10" };
        }
    };

    const urgency = getUrgency(donation.expiry_time);

    return (
        <div className={`bg-white/5 rounded-[2rem] border p-6 backdrop-blur-xl transition-all duration-300 hover:shadow-[0_10px_30px_-15px_rgba(16,185,129,0.2)] ${urgency?.borderClass || "border-white/10"}`}>
            <div className="flex justify-between items-start mb-4">
                <div>
                    <h3 className="text-xl font-bold text-white leading-tight pr-2">
                        {donation.food_name}
                    </h3>
                </div>
                <div className="flex flex-col items-end gap-1.5 shrink-0">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold tracking-wider border ${
                        donation.status === "AVAILABLE"
                            ? "bg-green-500/20 text-green-400 border-green-500/20"
                            : donation.status === "CLAIMED"
                            ? "bg-yellow-500/20 text-yellow-400 border-yellow-500/20"
                            : donation.status === "DELIVERED" || donation.status === "COMPLETED"
                            ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/20"
                            : "bg-white/10 text-slate-300 border-white/10"
                    }`}>
                        {donation.status}
                    </span>

                    {urgency && (
                        <span className={`px-2.5 py-0.5 rounded-md text-[10px] font-bold border uppercase flex items-center gap-1 ${urgency.badgeClass}`}>
                            {urgency.level === "CRITICAL" && <AlertTriangle size={10} />}
                            {urgency.text}
                        </span>
                    )}
                </div>
            </div>

            <div className="space-y-3 bg-[#0A1120] rounded-xl p-4 border border-white/5 text-sm mb-6">
                <p className="flex justify-between">
                    <span className="text-slate-400">Type</span>
                    <span className="text-white font-medium">{donation.food_type || 'General'}</span>
                </p>
                <p className="flex justify-between">
                    <span className="text-slate-400">Quantity</span>
                    <span className="text-white font-medium">{donation.quantity} kg</span>
                </p>
                <p className="flex justify-between">
                    <span className="text-slate-400">Pickup</span>
                    <span className="text-white font-medium truncate max-w-[150px] sm:max-w-xs">{donation.pickup_address || 'Pending'}</span>
                </p>

                {donation.predicted_waste != null && (
                    <p className="flex justify-between border-t border-white/5 pt-2 mt-2">
                        <span className="text-cyan-400">Predicted Waste</span>
                        <span className="text-cyan-400 font-bold">{donation.predicted_waste} kg</span>
                    </p>
                )}

                {donation.expiry_time && (
                    <p className="flex justify-between text-xs pt-1 border-t border-white/5 mt-2">
                        <span className="text-slate-500 flex items-center gap-1">
                            <Clock size={12} /> Expiry Window
                        </span>
                        <span className="text-slate-300 font-medium">
                            {new Date(donation.expiry_time).toLocaleString([], { dateStyle: 'short', timeStyle: 'short' })}
                        </span>
                    </p>
                )}
            </div>

            {action && (
                <div className="mt-4 pt-4 border-t border-white/10">
                    {action}
                </div>
            )}
        </div>
    );
}

export default DonationCard;