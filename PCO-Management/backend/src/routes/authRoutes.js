
import express from "express";

import {
  registerAdmin,
} from "../controllers/authController.js";

const router = express.Router();

// Admin Registration Route
router.post("/register", registerAdmin);

export default router;
