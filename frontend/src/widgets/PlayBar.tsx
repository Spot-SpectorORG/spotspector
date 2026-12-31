import { useRef, useEffect } from 'react'
import { usePlayerStore } from '../enties/player/playerStore'


export default function PlayBar() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const { currentTrack, isPlaying, volume, togglePlay, setIsPlaying } = usePlayerStore();

  useEffect(() => {
    if (!audioRef.current) return;

    if (isPlaying && currentTrack) {
      audioRef.current.play().catch(() => { });
    } else {
      audioRef.current.pause()
    }
   }, [currentTrack, isPlaying])

  useEffect(() => {
    if (!audioRef.current) return;
    audioRef.current.volume = volume;
  },[volume])

  return (
    <>
      <div className="player-bar">
        <audio ref={audioRef} onEnded={() => setIsPlaying(false)} />
    <div className="player-bar-inner">
      <div className="player-left">
        <div className="player-cover-placeholder" />
        <div className="player-track-info">
          <div className="player-track-title">Paper Satellites</div>
          <div className="player-track-artist">Lune Atlas</div>
        </div>
        <button type="button" className="player-like-btn">
          ♥
        </button>
      </div>

      <div className="player-center">
        <div className="player-controls">
          <button type="button" className="player-step-btn">
            ⏮
          </button>
          <button type="button" className="player-main-btn" onClick={togglePlay}>
            {isPlaying ? '❚❚' : '▶'}
          </button>
          <button type="button" className="player-step-btn">
            ⏭
          </button>
        </div>

        <div className="player-progress-wrap">
          <span className="player-time">1:15</span>
          <div className="player-progress-bar">
            <div className="player-progress-fill" />
            <div className="player-progress-thumb" />
          </div>
          <span className="player-time">3:24</span>
        </div>
      </div>

      <div className="player-right">
        <button type="button" className="player-vol-btn">
          ♪
        </button>
        <div className="player-vol-bar">
          <div className="player-vol-fill" />
          <div className="player-vol-thumb" />
        </div>
      </div>
    </div>
  </div>
  </>
  )

}
