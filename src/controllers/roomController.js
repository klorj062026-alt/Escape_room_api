import { room } from "../models/index.js";
import roomValidator from "../validators/roomValidator.js";

export async function getRooms(req, res) {
  try {
    const rooms = await room.findAll();
    return res.json(rooms);
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
    console.error(error);
  }
}

export async function createRoom(req, res) {
  try {
    const result = roomValidator.safeParse(req.body);
    if (!result.success) {
      return res.status(400).json(result.error.issues);
    }
    const newRoom = await room.create(result.data);
    return res.status(201).json(newRoom);
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
    console.error(error);
  }
}
