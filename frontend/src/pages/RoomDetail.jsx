import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';

export default function RoomDetail() {
  const { roomId } = useParams();
  const [room, setRoom] = useState(null);
  const [furniture, setFurniture] = useState([]);
  const [newFurnName, setNewFurnName] = useState('');

  const fetchRoomData = () => {
    fetch(`http://localhost:3000/api/rooms/${roomId}`)
      .then(res => res.json())
      .then(data => setRoom(data));

    fetch(`http://localhost:3000/api/rooms/${roomId}/furniture`)
      .then(res => res.json())
      .then(data => setFurniture(data));
  };

  useEffect(() => {
    fetchRoomData();
  }, [roomId]);

  const addFurniture = (e) => {
    e.preventDefault();
    fetch(`http://localhost:3000/api/rooms/${roomId}/furniture`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: newFurnName, width: 100, height: 100 })
    }).then(() => {
      setNewFurnName('');
      fetchRoomData();
    });
  };

  const deleteFurniture = (id) => {
    fetch(`http://localhost:3000/api/furniture/${id}`, { method: 'DELETE' })
      .then(() => fetchRoomData());
  };

  if (!room) return <p>Загрузка...</p>;

  return (
    <div>
      <h2>Комната: {room.name}</h2>
      <p>{room.description}</p>
      <hr />
      
      <h3>Мебель в этой комнате</h3>
      <form onSubmit={addFurniture} style={{ marginBottom: '20px' }}>
        <input 
          value={newFurnName} 
          onChange={(e) => setNewFurnName(e.target.value)} 
          placeholder="Название мебели (напр. Стол)" 
          required 
        />
        <button type="submit">Добавить мебель</button>
      </form>

      <ul>
        {furniture.map(item => (
          <li key={item.id} style={{ marginBottom: '10px' }}>
            <strong>{item.name}</strong> (Ш: {item.width} x В: {item.height}) 
            <button style={{ marginLeft: '10px', background: '#e0f7fa' }}>Примерить в AR</button>
            <button onClick={() => deleteFurniture(item.id)} style={{ marginLeft: '10px', color: 'red' }}>Удалить</button>
          </li>
        ))}
      </ul>
    </div>
  );
}