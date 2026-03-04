import { BrowserRouter, Route, Routes } from "react-router"
import AllSongs from "./componants/AllSongs"
import MusicPlayer from "./componants/MusicPlayer"
import MusicLists from "./componants/MusicLists"

function App() {
 
  return (
    <BrowserRouter>
    <div className="app">
    <main className="app-main">
      
        <div className="player-section"><MusicPlayer/></div>
        
         
        <div className="content-section">

          <Routes>
            <Route path="/" element={<AllSongs/>}/>
  
            <Route path="/music-lists" element={<MusicLists/>}/>
          </Routes>


        </div>

       </main>

    </div>
      
      </BrowserRouter>
    
  )
}

export default App
