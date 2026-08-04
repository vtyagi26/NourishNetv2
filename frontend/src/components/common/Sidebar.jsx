import { NavLink } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { Home, LayoutDashboard, PlusCircle, List, ClipboardCheck, Truck } from "lucide-react";

function Sidebar() {
    const { user } = useAuth();

    if (!user) return null;

    // Helper to map icons to paths
    const getIcon = (path) => {
        if (path === "/restaurant" || path === "/ngo" || path === "/volunteer" || path === "/admin" || path.includes("dashboard")) return <Home size={20} />;
        if (path.includes("create")) return <PlusCircle size={20} />;
        if (path.includes("donations") || path.includes("claims")) return <List size={20} />;
        if (path.includes("deliveries")) return <Truck size={20} />;
        return <ClipboardCheck size={20} />;
    };

    const menus = {
        RESTAURANT: [
            { name: "Home", path: "/restaurant" },
            { name: "Create Donation", path: "/restaurant/create-donation" },
            { name: "My Donations", path: "/restaurant/my-donations" },
            { name: "Donation Stats", path: "/restaurant/stats" }
        ],
        NGO: [
            { name: "Home", path: "/ngo" },
            { name: "Browse Donations", path: "/ngo/claims" },
            { name: "My Active Claims", path: "/ngo/my-claims" },
            { name: "Completed Claims", path: "/ngo/completed-claims" }
        ],
        VOLUNTEER: [
            { name: "Home", path: "/volunteer" },
            { name: "Assigned Deliveries", path: "/volunteer/deliveries" },
            { name: "Completed (15 Days)", path: "/volunteer/completed-deliveries" }
        ],
        ADMIN: [
            { name: "Dashboard", path: "/admin" }
        ]
    };

    const roleMenu = menus[user.role] || [];

    return (
        <aside className="w-64 min-h-[calc(100vh-73px)] border-r border-white/10 bg-[#0A1120]/50 backdrop-blur-xl p-6 hidden md:block">
            <div className="space-y-2">
                {roleMenu.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        end // Add 'end' so parent routes don't stay active when on child routes
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 font-medium ${
                                isActive
                                    ? "bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 border border-emerald-500/30 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.1)]"
                                    : "text-slate-400 hover:bg-white/5 hover:text-white border border-transparent"
                            }`
                        }
                    >
                        {getIcon(item.path)}
                        {item.name}
                    </NavLink>
                ))}
            </div>
        </aside>
    );
}

export default Sidebar;