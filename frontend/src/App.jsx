import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import RoomList from './pages/RoomList';
import RoomDetail from './pages/RoomDetail';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app-container">
        <header>
          <h1>AR Furniture App MVP</h1>
          <nav>
            <Link to="/">Мои комнаты</Link>
          </nav>
        </header>
        <main>
          <Routes>
            <Route path="/" element={<RoomList />} />
            <Route path="/rooms/:roomId" element={<RoomDetail />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;