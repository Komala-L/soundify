import {
    createContext,
    useContext,
    useEffect,
    useRef,
    useState
} from "react";

import api from "../services/api";

const MusicContext = createContext();

export const MusicProvider = ({ children }) => {
    const [songs, setSongs] = useState([]);
    const [albums, setAlbums] = useState([]);
    const [currentSong, setCurrentSong] = useState(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [loading, setLoading] = useState(false);

    const audioRef = useRef(new Audio());

    const fetchMusic = async () => {
        setLoading(true);
        try {
            const [musicResponse, albumResponse] = await Promise.all([
                api.get("/music/"),
                api.get("/music/albums")
            ]);

            setSongs(musicResponse.data.musics || []);
            setAlbums(albumResponse.data.albums || []);
        } finally {
            setLoading(false);
        }
    };

    const playSong = (song) => {
        const audio = audioRef.current;

        if (currentSong?._id === song._id) {
            if (audio.paused) {
                audio.play().then(() => setIsPlaying(true))
                    .catch(() => setIsPlaying(false));
            } else {
                audio.pause();
                setIsPlaying(false);
            }
            return;
        }

        setCurrentSong(song);
        audio.src = song.uri;

        audio.play()
            .then(() => setIsPlaying(true))
            .catch((error) => {
                console.error("Audio playback failed:", error);
                setIsPlaying(false);
            });
    };

    const togglePlay = () => {
        const audio = audioRef.current;

        if (!currentSong) return;

        if (audio.paused) {
            audio.play()
                .then(() => setIsPlaying(true))
                .catch(console.error);
        } else {
            audio.pause();
            setIsPlaying(false);
        }
    };

    const playNext = () => {
        if (!songs.length || !currentSong) return;

        const index = songs.findIndex(
            song => song._id === currentSong._id
        );

        playSong(songs[(index + 1) % songs.length]);
    };

    const playPrevious = () => {
        if (!songs.length || !currentSong) return;

        const index = songs.findIndex(
            song => song._id === currentSong._id
        );

        playSong(songs[(index - 1 + songs.length) % songs.length]);
    };

    useEffect(() => {
        const audio = audioRef.current;

        const handleEnded = () => {
            if (songs.length > 0 && currentSong) {
                const index = songs.findIndex(
                    song => song._id === currentSong._id
                );

                if (index !== -1) {
                    playSong(songs[(index + 1) % songs.length]);
                }
            }
        };

        const handlePause = () => setIsPlaying(false);
        const handlePlay = () => setIsPlaying(true);

        audio.addEventListener("ended", handleEnded);
        audio.addEventListener("pause", handlePause);
        audio.addEventListener("play", handlePlay);

        return () => {
            audio.removeEventListener("ended", handleEnded);
            audio.removeEventListener("pause", handlePause);
            audio.removeEventListener("play", handlePlay);
            audio.pause();
        };
    }, [songs, currentSong]);

    return (
        <MusicContext.Provider value={{
            songs,
            albums,
            loading,
            currentSong,
            isPlaying,
            audioRef,
            fetchMusic,
            playSong,
            togglePlay,
            playNext,
            playPrevious
        }}>
            {children}
        </MusicContext.Provider>
    );
};

export const useMusic = () => useContext(MusicContext);
