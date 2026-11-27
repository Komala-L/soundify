import { useEffect } from "react";
import { useMusic } from "../context/MusicContext";
import MusicCard from "../components/MusicCard";
import { Play, Disc3 } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Home() {
    const {
        songs,
        albums,
        loading,
        fetchMusic,
        playSong
    } = useMusic();

    const navigate = useNavigate();

    useEffect(() => {
        fetchMusic().catch(error =>
            console.error("Unable to fetch music:", error)
        );
    }, []);

    return (
        <div className="home-page">
            <header className="top-header">
                <div>
                    <span className="eyebrow">YOUR MUSIC SPACE</span>
                    <h1>Good music. Good mood.</h1>
                    <p>Discover your next favourite sound.</p>
                </div>
                <div className="header-note">♫</div>
            </header>

            <section className="featured-banner">
                <div>
                    <span className="eyebrow">SOUNDIFY COLLECTION</span>
                    <h2>Let the music<br />take over.</h2>
                    <p>Your favourite sounds, all in one place.</p>
                    <button
                        className="primary-btn"
                        onClick={() => songs[0] && playSong(songs[0])}
                    >
                        <Play size={17} fill="currentColor" />
                        Play Music
                    </button>
                </div>
                <div className="banner-symbol">♫</div>
            </section>

            <section className="content-section">
                <div className="section-heading">
                    <div>
                        <span className="eyebrow">YOUR LIBRARY</span>
                        <h2>Recently added</h2>
                    </div>
                    <span className="item-count">{songs.length} tracks</span>
                </div>

                {loading ? (
                    <p className="muted">Loading your music...</p>
                ) : songs.length ? (
                    <div className="music-grid">
                        {songs.map(song => (
                            <MusicCard
                                key={song._id}
                                song={song}
                                onPlay={playSong}
                            />
                        ))}
                    </div>
                ) : (
                    <p className="empty-state">No songs available yet.</p>
                )}
            </section>

            <section className="content-section">
                <div className="section-heading">
                    <div>
                        <span className="eyebrow">EXPLORE COLLECTIONS</span>
                        <h2>Your albums</h2>
                    </div>
                    <Disc3 size={23} />
                </div>

                {albums.length ? (
                    <div className="album-grid">
                        {albums.map(album => (
                            <div
                                className="album-card"
                                key={album._id}
                                onClick={() => navigate(`/albums/${album._id}`)}
                            >
                                <div className="album-art">
                                    <Disc3 size={54} />
                                </div>
                                <h3>{album.title}</h3>
                                <p>{album.artist?.username || "Unknown Artist"}</p>
                                <small>{album.musics?.length || 0} tracks</small>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="empty-state">No albums available.</p>
                )}
            </section>
        </div>
    );
}
