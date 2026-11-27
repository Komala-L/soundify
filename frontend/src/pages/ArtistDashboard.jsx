import { useState } from "react";
import {
    Upload,
    Music2,
    CheckCircle,
    AlertCircle,
    FileAudio,
    Disc3
} from "lucide-react";
import api from "../services/api";

export default function ArtistDashboard() {
    const [title, setTitle] = useState("");
    const [musicFile, setMusicFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const handleUpload = async (e) => {
        e.preventDefault();
        setMessage("");
        setError("");

        if (!title.trim() || !musicFile) {
            setError("Please enter a song title and select an audio file.");
            return;
        }

        const formData = new FormData();
        formData.append("title", title.trim());
        formData.append("music", musicFile);

        try {
            setLoading(true);

            const response = await api.post("/music/upload", formData);

            setMessage(response.data.message || "Music uploaded successfully!");
            setTitle("");
            setMusicFile(null);
            e.target.reset();

        } catch (err) {
            console.error("Music Upload Error:", err);
            console.error("Backend Response:", err.response?.data);

            setError(
                err.response?.data?.message ||
                err.message ||
                "Music upload failed. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="page-container artist-page">

            <div className="artist-welcome">
                <div>
                    <span className="artist-eyebrow">CREATOR STUDIO</span>
                    <h1>Artist Dashboard</h1>
                    <p>
                        Your music deserves to be heard.
                        Upload your tracks and share them with the world.
                    </p>
                </div>

                <div className="artist-hero-icon">
                    <Music2 size={54} />
                </div>
            </div>

            <div className="artist-stats">
                <div className="artist-stat-card">
                    <div className="artist-stat-icon">
                        <Music2 size={22} />
                    </div>
                    <div>
                        <span>Music Studio</span>
                        <h3>Upload Tracks</h3>
                    </div>
                </div>

                <div className="artist-stat-card">
                    <div className="artist-stat-icon">
                        <Disc3 size={22} />
                    </div>
                    <div>
                        <span>Build Your Collection</span>
                        <h3>Create Albums</h3>
                    </div>
                </div>
            </div>

            <div className="upload-card">
                <div className="upload-heading">
                    <div className="upload-heading-icon">
                        <Upload size={23} />
                    </div>
                    <div>
                        <h2>Upload New Music</h2>
                        <p>Add a new track to Soundify</p>
                    </div>
                </div>

                <form onSubmit={handleUpload} className="upload-form">

                    <div className="form-group">
                        <label htmlFor="songTitle">Song Title</label>
                        <input
                            id="songTitle"
                            type="text"
                            placeholder="Enter your song title"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                        />
                    </div>

                    <div className="form-group">
                        <label>Select Audio File</label>

                        <label className="file-upload-area">
                            <input
                                type="file"
                                accept="audio/*"
                                onChange={(e) =>
                                    setMusicFile(e.target.files?.[0] || null)
                                }
                            />

                            <FileAudio size={34} />

                            <strong>
                                {musicFile
                                    ? musicFile.name
                                    : "Choose an audio file"}
                            </strong>

                            <span>
                                {musicFile
                                    ? `${(musicFile.size / (1024 * 1024)).toFixed(2)} MB`
                                    : "MP3, WAV and other supported audio formats"}
                            </span>

                            <span className="browse-label">
                                Browse Files
                            </span>
                        </label>
                    </div>

                    <button
                        type="submit"
                        className="upload-submit-btn"
                        disabled={loading}
                    >
                        <Upload size={19} />
                        {loading ? "Uploading..." : "Upload Music"}
                    </button>
                </form>

                {message && (
                    <div className="upload-feedback success">
                        <CheckCircle size={19} />
                        {message}
                    </div>
                )}

                {error && (
                    <div className="upload-feedback error">
                        <AlertCircle size={19} />
                        {error}
                    </div>
                )}
            </div>

            <div className="artist-tip">
                <Music2 size={20} />
                <p>
                    <strong>Creator tip:</strong> Use a clear song title
                    and a good-quality audio file for the best listening experience.
                </p>
            </div>

        </div>
    );
}
