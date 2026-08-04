import React, { useState } from "react";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import { 
    Home, 
    ClipboardList, 
    PlusCircle, 
    Truck, 
    LogOut, 
    Menu, 
    X,
    BarChart2,
    CheckCircle2
} from "lucide-react";

const DashboardLayout = () => {
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const navigate = useNavigate();
    const location = useLocation();

    // Determine role based on current URL path
    const path = location.pathname;
    let role = "USER";
    if (path.includes("/ngo")) role = "NGO";
    else if (path.includes("/restaurant")) role = "RESTAURANT";
    else if (path.includes("/volunteer")) role = "VOLUNTEER";

    const handleLogout = () => {
        localStorage.clear();
        navigate("/auth/login");
    };

    // Role-specific navigation links
    const getNavLinks = () => {
        if (role === "NGO") {
            return [
                { name: "Home", path: "/ngo", icon: <Home size={20} /> },
                { name: "Browse Donations", path: "/ngo/claims", icon: <ClipboardList size={20} /> },
                { name: "My Active Claims", path: "/ngo/my-claims", icon: <ClipboardList size={20} /> },
                { name: "Completed Claims", path: "/ngo/completed-claims", icon: <CheckCircle2 size={20} /> },
            ];
        }
        if (role === "RESTAURANT") {
            return [
                { name: "Home", path: "/restaurant", icon: <Home size={20} /> },
                { name: "Create Donation", path: "/restaurant/create-donation", icon: <PlusCircle size={20} /> },
                { name: "My Donations", path: "/restaurant/my-donations", icon: <ClipboardList size={20} /> },
                { name: "Donation Stats", path: "/restaurant/stats", icon: <BarChart2 size={20} /> },
            ];
        }
        if (role === "VOLUNTEER") {
            return [
                { name: "Home", path: "/volunteer", icon: <Home size={20} /> },
                { name: "Assigned Deliveries", path: "/volunteer/deliveries", icon: <Truck size={20} /> },
                { name: "Completed (15 Days)", path: "/volunteer/completed-deliveries", icon: <CheckCircle2 size={20} /> },
            ];
        }
        return [];
    };

    const links = getNavLinks();

    return (
        <div className="min-h-screen bg-[#050B14] text-slate-200 flex flex-col">
            {/* Top Navbar */}
            <header className="h-[73px] border-b border-white/10 bg-[#0A1120]/80 backdrop-blur-xl px-6 flex items-center justify-between sticky top-0 z-50">
                <div className="flex items-center gap-4">
                    <button 
                        onClick={() => setSidebarOpen(!sidebarOpen)}
                        className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 transition-colors"
                    >
                        {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                    <span className="text-xl font-black bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                        NourishNet <span className="text-xs uppercase tracking-widest text-slate-400 font-normal ml-2">({role})</span>
                    </span>
                </div>

                <button 
                    onClick={handleLogout}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm font-bold hover:bg-red-500/20 transition-all"
                >
                    <LogOut size={16} /> Logout
                </button>
            </header>

            <div className="flex flex-1 overflow-hidden">
                {/* Sidebar */}
                <aside className={`${sidebarOpen ? "w-64" : "w-0"} transition-all duration-300 bg-[#0A1120]/60 backdrop-blur-xl border-r border-white/10 overflow-hidden flex flex-col justify-between`}>
                    <div className="p-6 space-y-2">
                        <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4 px-3">Navigation</p>
                        {links.map((link) => {
                            const isActive = location.pathname === link.path;
                            return (
                                <button
                                    key={link.path}
                                    onClick={() => navigate(link.path)}
                                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm transition-all ${
                                        isActive 
                                        ? "bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-cyan-400 border border-cyan-500/30 shadow-[0_0_15px_rgba(6,182,212,0.1)]" 
                                        : "text-slate-400 hover:text-white hover:bg-white/5"
                                    }`}
                                >
                                    {link.icon}
                                    {link.name}
                                </button>
                            );
                        })}
                    </div>
                </aside>

                {/* Main Content Area */}
                <main className="flex-1 overflow-y-auto">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default DashboardLayout;