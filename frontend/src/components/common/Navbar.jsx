import { useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { LogOut, Leaf } from "lucide-react";

function Navbar() {
    const navigate = useNavigate();
    const { user, logout } = useAuth();

    const handleLogout = () => {
        logout();
        navigate("/auth/login");
    };

    return (
        <nav className="sticky top-0 z-50 backdrop-blur-2xl bg-[#050B14]/80 border-b border-white/10 px-6 py-4">
            <div className="max-w-7xl mx-auto flex justify-between items-center">
                <div 
                    className="flex items-center gap-3 cursor-pointer group"
                    onClick={() => navigate("/")}
                >
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-cyan-400 flex items-center justify-center shadow-[0_0_15px_rgba(16,185,129,0.3)] group-hover:shadow-[0_0_25px_rgba(16,185,129,0.5)] transition-all">
                        <Leaf className="text-white" size={20} />
                    </div>
                    <span className="text-2xl font-bold text-white tracking-tight">
                        Nourish<span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">Net</span>
                    </span>
                </div>

                <div className="flex items-center gap-6">
                    {user && (
                        <>
                            <div className="flex flex-col items-end hidden md:flex">
                                <span className="text-sm font-semibold text-white">{user.name}</span>
                                <span className="text-xs text-emerald-400 font-medium tracking-wider">{user.role}</span>
                            </div>
                            <button
                                onClick={handleLogout}
                                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:bg-red-500/10 hover:border-red-500/30 transition-all duration-300"
                            >
                                <LogOut size={16} />
                                <span className="hidden sm:inline">Logout</span>
                            </button>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
}

export default Navbar;