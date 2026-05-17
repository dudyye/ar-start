const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// База данных в памяти (Mock DB)
let rooms = [
  { id: '1', name: 'Моя Гостиная', description: 'Светлая комната на южной стороне' }
];
let furnitures = [
  { id: '1', roomId: '1', name: 'Угловой диван', width: 200, height: 85, modelUrl: 'sofa3d.glb' }
];

// --- ENDPOINTS ДЛЯ ROOM (Комнаты) ---

// READ: Получить все комнаты
app.get('/api/rooms', (req, res) => {
  res.json(rooms);
});

// READ: Получить одну комнату по ID
app.get('/api/rooms/:id', (req, res) => {
  const room = rooms.find(r => r.id === req.params.id);
  if (!room) return res.status(404).json({ error: 'Room not found' });
  res.json(room);
});

// CREATE: Создать комнату
app.post('/api/rooms', (req, res) => {
  const newRoom = {
    id: Date.now().toString(),
    name: req.body.name,
    description: req.body.description
  };
  rooms.push(newRoom);
  res.status(201).json(newRoom);
});

// DELETE: Удалить комнату (и связанную мебель)
app.delete('/api/rooms/:id', (req, res) => {
  rooms = rooms.filter(r => r.id !== req.params.id);
  furnitures = furnitures.filter(f => f.roomId !== req.params.id); // Удаляем мебель в этой комнате
  res.status(204).send();
});

// --- ENDPOINTS ДЛЯ FURNITURE (Мебель) ---

// READ: Получить мебель конкретной комнаты
app.get('/api/rooms/:roomId/furniture', (req, res) => {
  const roomFurnitures = furnitures.filter(f => f.roomId === req.params.roomId);
  res.json(roomFurnitures);
});

// CREATE: Добавить мебель в комнату
app.post('/api/rooms/:roomId/furniture', (req, res) => {
  const newFurniture = {
    id: Date.now().toString(),
    roomId: req.params.roomId,
    name: req.body.name,
    width: req.body.width,
    height: req.body.height,
    modelUrl: req.body.modelUrl || 'placeholder.glb'
  };
  furnitures.push(newFurniture);
  res.status(201).json(newFurniture);
});

// DELETE: Удалить предмет мебели
app.delete('/api/furniture/:id', (req, res) => {
  furnitures = furnitures.filter(f => f.id !== req.params.id);
  res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`Backend is running on http://localhost:${PORT}`);
});