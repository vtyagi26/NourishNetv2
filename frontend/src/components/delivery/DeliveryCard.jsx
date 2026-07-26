function DeliveryCard({ delivery, action }) {
    return (
        <div className="bg-white/5 rounded-[2rem] border border-white/10 p-6 backdrop-blur-xl hover:border-white/20 transition-all duration-300">
            <div className="flex justify-between items-start mb-6">
                <div>
                    <h3 className="text-xl font-bold text-white mb-1">
                        Delivery #{delivery.id}
                    </h3>
                    <p className="text-sm text-slate-400">Claim ID: {delivery.claim_id}</p>
                </div>
                <span className={`px-4 py-1.5 rounded-full text-xs font-bold tracking-wider ${
                    delivery.status === "PENDING" ? "bg-yellow-500/20 text-yellow-400 border border-yellow-500/20" :
                    delivery.status === "IN_TRANSIT" ? "bg-blue-500/20 text-blue-400 border border-blue-500/20" :
                    "bg-green-500/20 text-green-400 border border-green-500/20"
                }`}>
                    {delivery.status}
                </span>
            </div>

            <div className="space-y-4 bg-[#0A1120] rounded-xl p-4 border border-white/5 text-sm mb-6">
                <div className="flex justify-between">
                    <span className="text-slate-400">Volunteer ID</span>
                    <span className="text-white font-medium">{delivery.volunteer_id ?? "Not Assigned"}</span>
                </div>
                <div className="flex justify-between">
                    <span className="text-slate-400">Coordinates</span>
                    <span className="text-emerald-400 font-medium text-right">
                        {delivery.current_lat ? `${delivery.current_lat}, ${delivery.current_lng}` : "Waiting for updates"}
                    </span>
                </div>
            </div>

            {action && (
                <div className="mt-4 border-t border-white/10 pt-4">
                    {action}
                </div>
            )}
        </div>
    );
}

export default DeliveryCard;