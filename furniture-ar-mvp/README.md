# Furniture AR MVP

MVP for real-time furniture try-on. Exactly two linked data entities:
1. FurnitureItem
2. RoomScene (contains furniturePlacements referencing FurnitureItem)

## Run

```bash
npm install
npm run install:all
npm run dev
```

Backend: http://localhost:3001
Frontend: http://localhost:5173

## API
- GET/POST `/api/furniture-items`
- GET/PUT/DELETE `/api/furniture-items/:id`
- GET/POST `/api/room-scenes`
- GET/PUT/DELETE `/api/room-scenes/:id`

The live try-on page uses the browser camera and places a furniture image overlay in real time. For production, replace image URLs with transparent PNG/WebP models and deploy frontend/backend to a cloud provider.
