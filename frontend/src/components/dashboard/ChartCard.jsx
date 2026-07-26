function ChartCard({ title, children }) {
    return (
        <div className="rounded-[2rem] bg-white/5 border border-white/10 p-6 backdrop-blur-xl">
            <h3 className="text-lg font-bold text-white mb-6">
                {title}
            </h3>
            <div className="w-full relative">
                {children}
            </div>
        </div>
    );
}

export default ChartCard;