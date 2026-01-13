# Mood Based Music App

A responsive React application that plays music based on your current mood with dynamic background changes.

## Features

- **4 Mood Options**: Happy, Sad, Angry, Relaxed
- **Dynamic Background**: Changes gradient based on selected mood
- **Audio Playback**: Plays mood-specific music
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Modern UI**: Attractive gradient backgrounds and smooth animations

## Installation

1. Clone the repository
2. Navigate to the project directory:
   ```bash
   cd mood
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

## Usage

1. Click on any mood button (Happy, Sad, Angry, Relaxed)
2. The background will change to match your mood
3. A personalized message will appear
4. Music will start playing automatically
5. Use the audio controls to pause/play or adjust volume

## Project Structure

```
mood/
├── public/
│   └── songs/          # Audio files
├── src/
│   ├── components/
│   │   └── MoodSelector.jsx
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
└── README.md
```

## Technologies Used

- React 18
- Vite
- CSS3 with responsive design
- HTML5 Audio API

## Browser Support

Works on all modern browsers that support HTML5 audio and CSS3 gradients.