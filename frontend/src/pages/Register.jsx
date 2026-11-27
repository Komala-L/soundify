import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Music2 } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Register() {
    const { register, loading } = useAuth();
    const navigate = useNavigate();

    const [form, setForm] = useState({
        username: "",
        email: "",
        password: "",
        role: "user"
    });

    const [error, setError] = useState("");

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        try {
            await register(form);
            navigate("/");
        } catch (err) {
            setError(err.response?.data?.message || "Registration failed");
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-decoration">
                <Music2 size={100} />
                <h1>Your sound.<br />Your world.</h1>
                <p>Create your personal music space.</p>
            </div>

            <form className="auth-form" onSubmit={handleSubmit}>
                <div className="brand">
                    <Music2 size={30} />
                    <span>soundify</span>
                </div>

                <h2>Create account</h2>
                <p>Join Soundify and discover music.</p>

                {error && <div className="error-message">{error}</div>}

                <label>Username</label>
                <input
                    name="username"
                    value={form.username}
                    onChange={handleChange}
                    placeholder="Choose a username"
                    required
                />

                <label>Email</label>
                <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    required
                />

                <label>Password</label>
                <input
                    name="password"
                    type="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="Create a password"
                    required
                />

                <label>Account type</label>
                <select name="role" value={form.role} onChange={handleChange}>
                    <option value="user">Listener</option>
                    <option value="artist">Artist</option>
                </select>

                <button className="auth-submit" disabled={loading}>
                    {loading ? "Creating account..." : "Create account"}
                </button>

                <p className="auth-switch">
                    Already registered? <Link to="/login">Sign in</Link>
                </p>
            </form>
        </div>
    );
}
