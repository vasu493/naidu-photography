import { Router, type IRouter } from "express";
import healthRouter from "./health";
import adminRouter from "./admin";
import contentRouter from "./content";
import contactRouter from "./contact";

const router: IRouter = Router();

router.use(healthRouter);
router.use("/admin", adminRouter);
router.use(contentRouter);
router.use(contactRouter);

export default router;
