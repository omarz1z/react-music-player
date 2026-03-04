
import { useState } from 'react'

const songs= [
{
        id:1,
        title:"Breaching",
    artist:"EchoBR",
    url:"/songs/Breaching.mp3",
    duration:'3:45' },
{   
        id:2,
        title:"Forgotten memories",
    artist:"EchoBR",
    url:"/songs/Forgotten.mp3",
    duration:'3:20' },
    {
        id:3,
        title:"Glacier Blue",
        artist:"EchoBR",
        url:"/songs/Glacier Blue.mp3",
        duration:'4:10' } ,

        {
        id:4,
        title:"Glacier Blue",
        artist:"EchoBR",
        url:"/songs/Glacier Blue.mp3",
        duration:'2:55' }
        ,
        {
        id:5,
        title:"In Love",
        artist:"EchoBR",
        url:"/songs/In Love.mp3",
        duration:'3:30' } , 
        {
        id:6,
        title:"Eternal echoes",
        artist:"EchoBR",
        url:"/songs/Eternal.mp3",
        duration:'4:00' },
        {
        id:7,
        title:"Fading light",
        artist:"EchoBR",
        url:"/songs/Fading.mp3",
        duration:'3:15' }
       




]





const useMusic = () => {

    const [currentTrack, setCurrentTrack ] = useState(null);
    const [allSongs, setAllSongs ] = useState(songs);
    const [currentTrackIndex, setCurrentTrackIndex ] = useState(0);
    const [currentTime, setCurrentTime ] = useState(0);
    const [duration, setDuration ] = useState(0);


    const nextTrack = () => {
       setCurrentTrackIndex((prev) => {
        const nextIndex = (prev + 1) % allSongs.length;
        setCurrentTrack(allSongs[nextIndex]);
        return nextIndex});
    }

       const prevTrack = () => {
       setCurrentTrackIndex((prev) => {
        const nextIndex = prev === 0 ? allSongs.length - 1 : prev - 1;
        setCurrentTrack(allSongs[nextIndex]);
        return nextIndex});
    }

    const handlePlaySong = (song,index) => {
 
        setCurrentTime(0);
        setCurrentTrack(song);
        setCurrentTrackIndex(index);
    }


    const formatTime =(time)=>{ 

       if (isNaN(time) || time === undefined) return "0:00"; 

       const minutes = Math.floor(time / 60);
         const seconds = Math.floor(time % 60);

         return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;


    }



  return (
   {allSongs, nextTrack, prevTrack, handlePlaySong, currentTrackIndex, currentTrack, currentTime , formatTime, duration , setCurrentTime, setDuration}
  )
}

export default useMusic