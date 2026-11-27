import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import { AuthProvider, useAuth } from "./context/AuthContext";
import { MusicProvider } from "./context/MusicContext";

import Sidebar from "./components/Sidebar";
import MusicPlayer from "./components/MusicPlayer";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import Album from "./pages/Album";
import ArtistDashboard from "./pages/ArtistDashboard";
import Albums from "./pages/Albums";

function ProtectedLayout() {
    const { user } = useAuth();

    if (!user) return <Navigate to="/login" replace />;

    return (
        <MusicProvider>
            <div className="app-layout">
                <Sidebar />
                <main className="main-content">
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route
                            path="/artist"
                            element={
                                user?.role === "artist"
                                    ? <ArtistDashboard />
                                    : <Navigate to="/" replace />
                            }
                        />
                        <Route path="/albums" element={<Albums />} />
                        <Route path="/albums/:albumId" element={<Album />} />
                        <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>
                </main>
                <MusicPlayer />
            </div>
        </MusicProvider>
    );
}

function AppRoutes() {
    const { user } = useAuth();

    return (
        <Routes>
            <Route
                path="/login"
                element={user ? <Navigate to="/" /> : <Login />}
            />
            <Route
                path="/register"
                element={user ? <Navigate to="/" /> : <Register />}
            />
            <Route path="/*" element={<ProtectedLayout />} />
        </Routes>
    );
}

export default function App() {
    return (
        <BrowserRouter>
            <AuthProvider>
                <AppRoutes />
            </AuthProvider>
        </BrowserRouter>
    );
}
