import cors from "cors";
import express from "express";
import healthRouter from "./routes/health";
import webhookRouter from "./routes/webhook";

const app = express();

app.use(cors());

app.use("/api", express.raw({ type: "application/json" }), webhookRouter);

app.use(express.json());

app.use("/api", healthRouter);

export default app;
