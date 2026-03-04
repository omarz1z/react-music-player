import React from 'react'
import useMusic from './hooks/useMusic'


const AllSongs = () => {
  const { allSongs, handlePlaySong , currentTrackIndex } = useMusic();
  return (
    <div className="all-songs">
      <h>All Songs({allSongs.length})</h>

      <div className='songs-grid'>

        {allSongs.map((song, key) => (
          <div key={key} className={`song-card ${currentTrackIndex === key ? 'active' : ''}`}
           onClick={()=>handlePlaySong(song,key)}>
            <h3 className='song-title'>{song.title}</h3>
            <p className='song-artist'>{song.artist}</p>
            <span className='song-duration'>{song.duration}</span>
          </div>
        ))}
      </div>


       </div>
  )
}

export default AllSongs