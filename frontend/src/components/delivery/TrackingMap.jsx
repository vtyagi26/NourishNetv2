function TrackingMap({ latitude, longitude }) {
    if (!latitude || !longitude) {
        return (
            <div className="w-full h-[300px] rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center flex-col gap-3">
                <div className="w-10 h-10 border-4 border-emerald-500/20 border-t-emerald-500 rounded-full animate-spin" />
                <p className="text-slate-400 font-medium">Awaiting live location...</p>
            </div>
        );
    }

    return (
        <div className="bg-white/5 rounded-2xl border border-white/10 p-4 backdrop-blur-xl">
            <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-white">Live Location</h3>
                <div className="flex gap-3 text-xs font-medium text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-lg border border-emerald-500/20">
                    <span>Lat: {latitude}</span>
                    <span>Lng: {longitude}</span>
                </div>
            </div>

            <div className="overflow-hidden rounded-xl border border-white/10 relative">
                {/* Fallback glow behind map */}
                <div className="absolute inset-0 bg-emerald-500/5 animate-pulse" />
                <iframe
                    title="delivery-location"
                    width="100%"
                    height="300"
                    style={{ border: 0, position: 'relative', zIndex: 10 }}
                    loading="lazy"
                    src={`https://maps.google.com/maps?q=${latitude},${longitude}&z=15&output=embed`}
                />
            </div>
        </div>
    );
}

export default TrackingMap;