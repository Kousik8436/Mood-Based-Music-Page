import React from "react";

const moods = [
    {
        name: "Happy",
        color: "#ffe066",
        message: "😃You Look Cheerful",
        audio: "/songs/happy.mp3.mp3"
    },
    {
        name: "Sad",
        color: "#74c0fc",
        message: "😔. It's okay to feel sad",
        audio: "/songs/sad.mp3.mp3"
    },
    {
        name: "Angry",
        color: "#ff6b6b",
        message: "Okay😡. Take a Deep Breath😤",
        audio: "/songs/angry.mp3.mp3"
    },
    {
        name: "Relaxed",
        color: "#b2f2bb",
        message: "🥳Chill vibes only",
        audio: "/songs/relaxed.mp3.mp3"
    }
]

const MoodSelector = ({onMoodChange})=>{
    return (
        <div className="mood-buttons">
            {moods.map((mood)=>(
                <button key={mood.name} style={{backgroundColor: mood.color}} onClick={()=> onMoodChange(mood)}>
                    {mood.name}
                </button>
            ))}
        </div>
    )
}

export default MoodSelector;