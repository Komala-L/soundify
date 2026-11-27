import { useEffect, useState } from "react";
import { Disc3, Music2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

export default function Albums() {
    const [albums, setAlbums] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchAlbums = async () => {
            try {
                const response = await api.get("/music/albums");
                setAlbums(response.data.albums || []);
            } catch (error) {
                console.error("Failed to fetch albums:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchAlbums();
    }, []);

    if (loading) return <p>Loading albums...</p>;

    return (
        <div className="page-container">
            <h1>Your Albums</h1>
            <p>Explore music collections on Soundify.</p>

            <div className="music-grid">
                {albums.map((album) => (
                    <div
                        key={album._id}
                        className="music-card"
                        onClick={() => navigate(`/albums/${album._id}`)}
                    >
                        <div className="music-artwork">
                            <Disc3 size={45} />
                        </div>

                        <h3>{album.title}</h3>

                        <p>
                            {album.artist?.username || "Unknown Artist"}
                        </p>

                        <small>
                            {album.musics?.length || 0} songs
                        </small>
                    </div>
                ))}
            </div>

            {albums.length === 0 && (
                <p>No albums available yet.</p>
            )}
        </div>
    );
}
