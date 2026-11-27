import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Play, Disc3 } from "lucide-react";
import api from "../services/api";
import { useMusic } from "../context/MusicContext";

export default function Album() {
    const { albumId } = useParams();
    const [album, setAlbum] = useState(null);
    const [loading, setLoading] = useState(true);
    const { playSong } = useMusic();

    useEffect(() => {
        const fetchAlbum = async () => {
            try {
                const response = await api.get(`/music/albums/${albumId}`);
                setAlbum(response.data.album);
            } catch (error) {
                console.error("Unable to fetch album:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchAlbum();
    }, [albumId]);

    if (loading) return <p className="muted">Loading album...</p>;
    if (!album) return <p className="empty-state">Album not found.</p>;

    return (
        <div className="home-page">
            <div className="album-detail-header">
                <div className="large-album-art">
                    <Disc3 size={100} />
                </div>

                <div>
                    <span className="eyebrow">ALBUM</span>
                    <h1>{album.title}</h1>
                    <p>{album.artist?.username || "Unknown Artist"}</p>
         um         <p>{album.musics?.length || 0} songs</p>
                </div>
            </div>

            <h2>Tracks</h2>

            {album.musics?.length ? album.musics.map((song, index) => (
                <div className="track-row" key={song._id}>
                    <span>{index + 1}</span>
                    <div>
                        <strong>{song.title}</strong>
                        <small>{album.artist?.username}</small>
                    </div>
                    <button onClick={() => playSong({
                        ...song,
                        artist: album.artist
                    })}>
                        <Play size={19} />
                    </button>
                </div>
            )) : (
                <p className="empty-state">This album has no songs yet.</p>
            )}
        </div>
    );
}
