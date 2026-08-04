import React from "react";

function TrackingMap({ latitude, longitude, destLatitude, destLongitude, destinationAddress }) {
    if (!latitude || !longitude) {
        return (
            <div className="w-full h-[320px] rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center flex-col gap-3">
                <div className="w-10 h-10 border-4 border-cyan-500/20 border-t-cyan-500 rounded-full animate-spin" />
                <p className="text-slate-400 font-medium text-sm">Awaiting live volunteer GPS position...</p>
            </div>
        );
    }

    const destQuery = destinationAddress 
        ? encodeURIComponent(destinationAddress)
        : (destLatitude && destLongitude ? `${destLatitude},${destLongitude}` : null);

    const mapSrc = destQuery 
        ? `https://maps.google.com/maps?saddr=${latitude},${longitude}&daddr=${destQuery}&output=embed`
        : `https://maps.google.com/maps?q=${latitude},${longitude}&z=15&output=embed`;

    return (
        <div className="bg-white/5 rounded-2xl border border-white/10 p-4 backdrop-blur-xl">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                <div className="bg-emerald-500/10 p-3 rounded-xl border border-emerald-500/20">
                    <span className="text-xs text-emerald-400 font-bold uppercase tracking-wider block mb-1">
                        🚚 Volunteer Live Location
                    </span>
                    <span className="text-white font-mono text-xs">
                        {typeof latitude === 'number' ? latitude.toFixed(5) : latitude}, {typeof longitude === 'number' ? longitude.toFixed(5) : longitude}
                    </span>
                </div>
                {destQuery ? (
                    <div className="bg-cyan-500/10 p-3 rounded-xl border border-cyan-500/20">
                        <span className="text-xs text-cyan-400 font-bold uppercase tracking-wider block mb-1">
                            📍 Destination Point
                        </span>
                        <span className="text-white font-medium text-xs truncate block">
                            {destinationAddress || `${destLatitude}, ${destLongitude}`}
                        </span>
                    </div>
                ) : (
                    <div className="bg-white/5 p-3 rounded-xl border border-white/10">
                        <span className="text-xs text-slate-400 font-bold uppercase tracking-wider block mb-1">
                            📍 Destination Point
                        </span>
                        <span className="text-slate-400 font-medium text-xs">
                            Pickup / NGO Destination
                        </span>
                    </div>
                )}
            </div>

            <div className="overflow-hidden rounded-xl border border-white/10 relative">
                <div className="absolute inset-0 bg-cyan-500/5 animate-pulse" />
                <iframe
                    title="delivery-tracking-map"
                    width="100%"
                    height="350"
                    style={{ border: 0, position: 'relative', zIndex: 10 }}
                    loading="lazy"
                    src={mapSrc}
                />
            </div>
        </div>
    );
}

export default TrackingMap;