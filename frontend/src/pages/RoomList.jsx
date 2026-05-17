import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function RoomList() {
  const [rooms, setRooms] = useState([]);
  const [name, setName] = useState('');

  const fetchRooms = () => {
    fetch('http://localhost:3000/api/rooms')
      .then(res => res.json())
      .then(data => setRooms(data));
  };

  useEffect(() => {
    fetchRooms();
  }, []);

  const createRoom = (e) => {
    e.preventDefault();
    fetch('http://localhost:3000/api/rooms', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, description: 'Новая комната' })
    }).then(() => {
      setName('');
      fetchRooms();
    });
  };

  const deleteRoom = (id) => {
    fetch(`http://localhost:3000/api/rooms/${id}`, { method: 'DELETE' })
      .then(() => fetchRooms());
  };

  return (
    <div>
      <h2>Список комнат</h2>
      <form onSubmit={createRoom} style={{ marginBottom: '20px' }}>
        <input 
          value={name} 
          onChange={(e) => setName(e.target.value)} 
          placeholder="Название комнаты (напр. Кухня)" 
          required 
        />
        <button type="submit">Добавить комнату</button>
      </form>
      
      <div style={{ display: 'grid', gap: '10px' }}>
        {rooms.map(room => (
          <div key={room.id} style={{ border: '1px solid #ccc', padding: '10px' }}>
            <h3>{room.name}</h3>
            <Link to={`/rooms/${room.id}`}>Открыть интерьер</Link>
            <button onClick={() => deleteRoom(room.id)} style={{ marginLeft: '10px', color: 'red' }}>Удалить</button>
          </div>
        ))}
      </div>
    </div>
  );
}