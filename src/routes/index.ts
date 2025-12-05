import { Router } from "express";
import { networkRouter } from "./network.routes";
import { qxRouter } from "./qx.routes";

export const router = Router();

router.use("/network", networkRouter);
router.use("/qx", qxRouter);
