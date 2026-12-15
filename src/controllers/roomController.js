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

export async function getRoomId(req, res) {
  try {
    const { id } = req.params;
    const roomById = await room.findByPk(id);
    if (!roomById) {
      return res.status(404).json({ error: "Room not found" });
    }
    return res.json(roomById);
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
    console.error(error);
  }
}

export async function updateRoom(req, res) {
  try {
    const { id } = req.params;
    const result = roomValidator.safeParse(req.body);
    if (!result.success) {
      return res.status(400).json(result.error.issues);
    }
    const [updated] = await room.update(result.data, { where: { id } });
    if (!updated) {
      return res.status(404).json({ error: "Room not found" });
    }
    const updatedRoom = await room.findByPk(id);
    return res.json(updatedRoom);
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
    console.error(error);
  }
}

export async function deleteRoom(req, res) {
  try {
    const { id } = req.params;
    const deletedRoom = await room.destroy({ where: { id } });
    if (!deletedRoom) {
      return res.status(404).json({ error: "Room not found" });
    }
    return res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
    console.error(error);
  }
}
