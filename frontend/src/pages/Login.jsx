import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Music2, Headphones } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Login() {
    const { login, loading } = useAuth();
    const navigate = useNavigate();

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        try {
            await login(username, password);
            navigate("/");
        } catch (err) {
            setError(err.response?.data?.message || "Login failed");
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-decoration">
                <Headphones size={100} />
                <h1>Music for<br />every moment.</h1>
                <p>Discover sounds that move you.</p>
            </div>

            <form className="auth-form" onSubmit={handleSubmit}>
                <div className="brand">
                    <Music2 size={30} />
                    <span>soundify</span>
                </div>

                <h2>Welcome back</h2>
                <p>Sign in and get lost in the music.</p>

                {error && <div className="error-message">{error}</div>}

                <label>Username or email</label>
                <input
                    value={username}
                    onChange={e => setUsername(e.target.value)}
                    placeholder="Enter username or email"
                    required
                />

                <label>Password</label>
                <input
                    type="password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="Enter password"
                    required
                />

                <button className="auth-submit" disabled={loading}>
                    {loading ? "Signing in..." : "Sign in"}
                </button>

                <p className="auth-switch">
                    Don't have an account? <Link to="/register">Create one</Link>
                </p>
            </form>
        </div>
    );
}
