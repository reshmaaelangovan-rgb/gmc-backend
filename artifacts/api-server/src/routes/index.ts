import { Router, type IRouter } from "express";
import healthRouter from "./health";
import authRouter from "./auth";
import stakesRouter from "./stakes";
import transactionsRouter from "./transactions";
import referralsRouter from "./referrals";
import adminRouter from "./admin";
import settingsRouter from "./settings";

const router: IRouter = Router();

router.use(healthRouter);
router.use("/auth", authRouter);
router.use("/stakes", stakesRouter);
router.use("/transactions", transactionsRouter);
router.use("/referrals", referralsRouter);
router.use("/admin", adminRouter);
router.use(settingsRouter);

export default router;
