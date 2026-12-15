import express from "express";
import helmet from "helmet";
import cors from "cors";
import cycleRoutes from "./modules/cycle/cycle.routes";
import { errorHandler, notFound } from "./middlewares/error-handler";

export const app = express();

// 1. Middleware that runs on every request
app.use(helmet());         // safe HTTP headers
app.use(cors());           // allow browsers on other sites to call the API
app.use(express.json());   // turn JSON request bodies into req.body

// 2. Routes
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});
app.use("/api/cycle", cycleRoutes);

// 3. Nothing matched, or something broke
app.use(notFound);
app.use(errorHandler);