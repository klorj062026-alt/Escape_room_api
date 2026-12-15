import { Router } from "express";
import {
  getRooms,
  createRoom,
  getRoomId,
  updateRoom,
  deleteRoom,
} from "../controllers/roomController.js";

const router = Router();

router.get("/", getRooms);
router.post("/", createRoom);

export default router;

router.get("/:id", getRoomId);

router.put("/:id", updateRoom);

router.delete("/:id", deleteRoom);
