import { Router } from "express";
import {
  getNetworkStatus,
  getTickTransactions,
} from "../services/qubicRpcService";

export const networkRouter = Router();

// GET /api/network/status
networkRouter.get("/status", async (_req, res, next) => {
  try {
    const status = await getNetworkStatus();
    res.json(status);
  } catch (err) {
    next(err);
  }
});

// GET /api/network/ticks/:tick/transactions
networkRouter.get("/ticks/:tick/transactions", async (req, res, next) => {
  try {
    const tick = Number(req.params.tick);
    if (Number.isNaN(tick)) {
      return res.status(400).json({ error: "tick must be a number" });
    }

    const txs = await getTickTransactions(tick);
    res.json(txs);
  } catch (err) {
    next(err);
  }
});
