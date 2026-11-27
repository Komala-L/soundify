import { useEffect, useState } from "react";
import {
    Play, Pause, SkipBack, SkipForward,
    Volume2, VolumeX
} from "lucide-react";

import { useMusic } from "../context/MusicContext";

export default function MusicPlayer() {
    const {
        currentSong,
        isPlaying,
        togglePlay,
        playNext,
        playPrevious,
        audioRef
    } = useMusic();

    const [progress, setProgress] = useState(0);
    const [duration, setDuration] = useState(0);
    const [volume, setVolume] = useState(0.7);

    useEffect(() => {
        const audio = audioRef.current;

        const update = () => {
            setProgress(audio.currentTime || 0);
            setDuration(audio.duration || 0);
        };

        audio.addEventListener("timeupdate", update);
        audio.addEventListener("loadedmetadata", update);

        return () => {
            audio.removeEventListener("timeupdate", update);
            audio.removeEventListener("loadedmetadata", update);
        };
    }, [audioRef]);

    useEffect(() => {
        audioRef.current.volume = volume;
    }, [volume, audioRef]);

    const formatTime = (time) => {
        if (!Number.isFinite(time)) return "0:00";
        const minutes = Math.floor(time / 60);
        const seconds = Math.floor(time % 60);
        return `${minutes}:${String(seconds).padStart(2, "0")}`;
    };

    const seek = (event) => {
        const value = Number(event.target.value);
        audioRef.current.currentTime = value;
        setProgress(value);
    };

    return (
        <footer className="music-player">
            <div className="player-song">
                {currentSong ? (
                    <>
                        <div className="mini-art">♫</div>
                        <div>
                            <strong>{currentSong.title}</strong>
                            <small>
                                {currentSong.artist?.username || "Unknown Artist"}
                            </small>
                        </div>
                    </>
                ) : (
                    <span className="muted">Select a song to play</span>
                )}
            </div>

            <div className="player-controls">
                <div className="control-buttons">
                    <button onClick={playPrevious} disabled={!currentSong}>
                        <SkipBack size={20} />
                    </button>

                    <button
                        className="main-play"
                        onClick={togglePlay}
                        disabled={!currentSong}
                    >
                        {isPlaying
                            ? <Pause size={20} fill="currentColor" />
                            : <Play size={20} fill="currentColor" />
                        }
                    </button>

                    <button onClick={playNext} disabled={!currentSong}>
                        <SkipForward size={20} />
                    </button>
                </div>

                <div className="progress-container">
                    <span>{formatTime(progress)}</span>
                    <input
                        type="range"
                        min="0"
                        max={duration || 0}
                        value={Math.min(progress, duration || 0)}
                        onChange={seek}
                    />
                    <span>{formatTime(duration)}</span>
                </div>
            </div>

            <div className="volume-control">
                <button
                    onClick={() => setVolume(volume > 0 ? 0 : 0.7)}
                    aria-label="Toggle volume"
                >
                    {volume > 0 ? <Volume2 size={19} /> : <VolumeX size={19} />}
                </button>

                <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.05"
                    value={volume}
                    onChange={e => setVolume(Number(e.target.value))}
                />
            </div>
        </footer>
    );
}
