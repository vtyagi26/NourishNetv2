function DonationCard({ donation, action }) {
    return (
        <div className="bg-white/5 rounded-[2rem] border border-white/10 p-6 backdrop-blur-xl hover:border-emerald-500/30 transition-all duration-300 hover:shadow-[0_10px_30px_-15px_rgba(16,185,129,0.2)]">
            <div className="flex justify-between items-start mb-6">
                <h3 className="text-xl font-bold text-white leading-tight pr-4">
                    {donation.food_name}
                </h3>
                <span className={`px-3 py-1 rounded-full text-xs font-bold tracking-wider shrink-0 border ${
                    donation.status === "AVAILABLE"
                        ? "bg-green-500/20 text-green-400 border-green-500/20"
                        : donation.status === "CLAIMED"
                        ? "bg-yellow-500/20 text-yellow-400 border-yellow-500/20"
                        : donation.status === "COMPLETED"
                        ? "bg-blue-500/20 text-blue-400 border-blue-500/20"
                        : "bg-white/10 text-slate-300 border-white/10"
                }`}>
                    {donation.status}
                </span>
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
                    <p className="flex justify-between text-xs pt-1">
                        <span className="text-slate-500">Expires</span>
                        <span className="text-red-400/80">
                            {new Date(donation.expiry_time).toLocaleString()}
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