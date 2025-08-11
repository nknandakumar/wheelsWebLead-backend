import { Router } from "express";
import {
	createDisbursement,
	getDisbursements,
	getDisbursementById,
} from "../controllers/disbursementController.js";

const router = Router();

router.post("/", createDisbursement);
router.get("/", getDisbursements);
router.get("/:id", getDisbursementById);

export default router;
