import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Profile from './components/Profile';
import Leaderboards from './components/Leaderboards';
import Tournaments from './components/Tournaments';

function App() {
  return (
    <div className="App">
      <Navbar />
      <main className="main-content">
        <div className="container">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/profile/:username" element={<Profile />} />
            <Route path="/leaderboards" element={<Leaderboards />} />
            <Route path="/tournaments" element={<Tournaments />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}

export default App;