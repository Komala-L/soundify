import { Home, Disc3, LogOut, Music2, Mic2 } from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Sidebar() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        await logout();
        navigate("/login");
    };

    return (
        <aside className="sidebar">
            <div className="brand">
                <Music2 size={30} />
                <span>soundify</span>
            </div>

            <p className="side-label">MENU</p>

            <NavLink to="/" className="side-link">
                <Home size={20} /> Home
            </NavLink>

            {user?.role === "artist" && (
                <NavLink to="/artist" className="side-link">
                    <Mic2 size={20} />
                    <span>Artist Dashboard</span>
                </NavLink>
            )}

            <NavLink to="/albums" className="side-link">
                <Disc3 size={20} /> Albums
            </NavLink>

            <div className="sidebar-bottom">
                <div className="user-info">
                    <div className="avatar">
                        {user?.username?.charAt(0).toUpperCase()}
                    </div>
                    <div>
                        <strong>{user?.username}</strong>
                        <small>{user?.role || "Listener"}</small>
                    </div>
                </div>

                <button className="logout-btn" onClick={handleLogout}>
                    <LogOut size={18} /> Logout
                </button>
            </div>
        </aside>
    );
}
