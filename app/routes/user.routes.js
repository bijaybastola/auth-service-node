import express from "express";
import {
  allAccess,
  userBoard,
  moderatorBoard,
  adminBoard
} from "../controllers/user.controller.js";

import {
  verifyToken,
  isModerator,
  isAdmin
} from "../middleware/authJwt.js";

const router = express.Router();

// public
router.get("/all", allAccess);

// user routes
router.get("/user", verifyToken, userBoard);

// moderator
router.get("/mod", verifyToken, isModerator, moderatorBoard);

// admin
router.get("/admin", verifyToken, isAdmin, adminBoard);

export default router;