import { Router } from "express";
import { getOrderBook } from "../services/qxService";
import { QxAssetKey, QX_ASSETS } from "../config/qubic";

export const qxRouter = Router();

// GET /api/qx/orderbook?asset=CFB
qxRouter.get("/orderbook", async (req, res, next) => {
  try {
    const assetParam =
      (req.query.asset as string | undefined)?.toUpperCase() ?? "CFB";

    const validAssets = Object.keys(QX_ASSETS) as QxAssetKey[];
    if (!validAssets.includes(assetParam as QxAssetKey)) {
      return res.status(400).json({
        error: "Invalid asset",
        validAssets,
      });
    }

    const orderBook = await getOrderBook(assetParam as QxAssetKey);

    // Podés agregar best bid/ask y spread directo desde backend
    const bestAsk =
      orderBook.asks
        .map((o) => Number(o.price))
        .filter((n) => !Number.isNaN(n))
        .sort((a, b) => a - b)[0] ?? null;

    const bestBid =
      orderBook.bids
        .map((o) => Number(o.price))
        .filter((n) => !Number.isNaN(n))
        .sort((a, b) => b - a)[0] ?? null;

    const spread =
      bestAsk !== null && bestBid !== null ? bestAsk - bestBid : null;

    res.json({
      asset: orderBook.asset,
      bestAsk,
      bestBid,
      spread,
      asks: orderBook.asks,
      bids: orderBook.bids,
    });
  } catch (err) {
    next(err);
  }
});
