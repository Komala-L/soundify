import { Play } from "lucide-react";

export default function MusicCard({ song, onPlay }) {
    return (
        <div className="music-card" onClick={() => onPlay(song)}>
            <div className="card-art">
                <span>♫</span>
                <button className="card-play">
                    <Play size={20} fill="currentColor" />
                </button>
            </div>

            <h3>{song.title}</h3>
            <p>{song.artist?.username || "Unknown Artist"}</p>
        </div>
    );
}
