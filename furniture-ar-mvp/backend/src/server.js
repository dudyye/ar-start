import express from "express";
import cors from "cors";
import furnitureRoutes from "./routes/furnitureRoutes.js";
import roomRoutes from "./routes/roomRoutes.js";

const app = express();
app.use(cors());
app.use(express.json({ limit: "2mb" }));
app.get("/api/health", (_req, res) => res.json({ status: "ok" }));
app.use("/api/furniture-items", furnitureRoutes);
app.use("/api/room-scenes", roomRoutes);
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ code: "internalError", message: "Unexpected server error." });
});

const port = process.env.PORT || 3001;
app.listen(port, () => console.log(`Backend running on http://localhost:${port}`));
