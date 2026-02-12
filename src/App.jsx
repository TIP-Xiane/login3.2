import { useState } from "react";
import LoginForm from "./components/LoginForm";
import Dashboard from "./components/Dashboard";
import bgVideo from "./assets/whitewaves.mp4";
import successVideo from "./assets/Aurawallpaper.mp4";

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div className="app">
      <video
        className="video-bg"
        src={isLoggedIn ? successVideo : bgVideo}
        autoPlay
        loop
        muted
        playsInline
      />

      <div className="container">
        {isLoggedIn ? (
          <Dashboard />
        ) : (
          <LoginForm onLogin={() => setIsLoggedIn(true)} />
        )}
      </div>
    </div>
  );
};

export default App;
