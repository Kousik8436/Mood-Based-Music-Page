import { use, useEffect, useRef, useState } from 'react';
import './App.css';
import MoodSelector from "./components/MoodSelector"

function App() {
  const [mood, setMood] = useState(null);
  const audioRef = useRef(null);

  useEffect(() => {
    if(mood && audioRef.current){
      audioRef.current.pause();
      audioRef.current.load();
      audioRef.current.play().catch(e => console.log('Audio play failed:', e));
    }
  }, [mood])
  return (
    <div className="App" style={{background: mood ? `linear-gradient(135deg, ${mood.color} 0%, #764ba2 100%)` : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'}}>
      <h1>Mood Based Music App</h1>
      <MoodSelector onMoodChange={setMood}/>
      {mood && (
        <>
        <p className='message'>{mood.message}</p>
        <div className='audio-container'>
          <audio ref={audioRef} controls>
            <source src={mood.audio} type="audio/mp3"/>
            Your browser does not support the audio element
          </audio>
        </div>
        </>
      )}
    </div>
  )
}

export default App