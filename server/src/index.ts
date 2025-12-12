import express from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import { createServer } from "http";
import { Server } from "socket.io";
import { env } from "./config/env";
import { AppDataSource } from "./data-source";
import authRoutes from "./routes/auth";
import docRoutes from "./routes/docs";
import commentRoutes from "./routes/comments";
import taskRoutes from "./routes/tasks";
import notificationRoutes from "./routes/notifications";
import { setupSwagger } from "./swagger";

const app = express();
app.use(cors({ origin: [/http:\/\/localhost:\d+/], credentials: true }));
app.use(helmet());
app.use(express.json());
app.use(cookieParser());
app.get("/api/health", (req, res) => res.json({ ok: true }));

app.use("/api/auth", authRoutes);
app.use("/api/docs", docRoutes);
app.use("/api/comments", commentRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/notifications", notificationRoutes);
setupSwagger(app);

const httpServer = createServer(app);
const io = new Server(httpServer, { cors: { origin: [/http:\/\/localhost:\d+/] } });

io.of("/collab").on("connection", socket => {
  socket.on("join_doc", id => {
    socket.join(`doc:${id}`);
    socket.emit("joined", id);
  });
  socket.on("op", ({ id, op }) => {
    socket.to(`doc:${id}`).emit("op", op);
  });
  socket.on("cursor", ({ id, cursor }) => {
    socket.to(`doc:${id}`).emit("cursor", { user: socket.id, cursor });
  });
});

AppDataSource.initialize()
  .then(() => {
    httpServer.listen(env.port, () => {});
  })
  .catch(() => {
    httpServer.listen(env.port, () => {});
  });
