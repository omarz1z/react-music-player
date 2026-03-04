import React, { useRef , useEffect } from 'react'
import useMusic from './hooks/useMusic'

const MusicPlayer = () => {
    console.log(currentTrack);
    const { currentTrack, currentTime, formatTime, duration, setCurrentTime, setDuration, nextTrack, prevTrack } = useMusic();
    const audioRef = useRef(null);
useEffect(() => {
  const audio = audioRef.current;
  if (!audio) return;

  const handleTimeUpdate = () => {
    setCurrentTime(audio.currentTime);
  };

  const handleLoadedMetadata = () => {
    setDuration(audio.duration);
  };

  const handleEnded = () => {
    setCurrentTime(0);
  };

  audio.addEventListener('timeupdate', handleTimeUpdate);
  audio.addEventListener('loadedmetadata', handleLoadedMetadata);
  audio.addEventListener('ended', handleEnded);

  return () => {
    audio.removeEventListener('timeupdate', handleTimeUpdate);
    audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
    audio.removeEventListener('ended', handleEnded);
  };



    },  [setDuration, setCurrentTime, currentTrack]);
  return (
    <div className="music-player">
        <audio ref={audioRef} src={currentTrack?.url || ''} preload='metadata' crossOrigin='anonymous' />

        <div className='track-info'>
            <h3 className='track-title'>{currentTrack?.title || "No Track Selected"}</h3>
            <p className='track-artist'>{currentTrack?.artist || "Unknown Artist"}</p>
        </div>
        <div className='progress-container'>

            <span className='time'>{formatTime(currentTime)}</span>
            <input type="range"  min="0" max={duration || 0} step="0.01" value={currentTime || 0} className="progress-bar" style={{}}/>
            <span className='time'>{formatTime(duration)}</span>
        </div>

        <div className="controls">
            <button className="prev-btn control-btn" onClick={prevTrack}></button>
            <button className="play-btn control-btn"></button>
            <button className="next-btn control-btn" onClick={nextTrack}></button>
        </div>
        
    </div>
    
  )
}

export default MusicPlayer                              










