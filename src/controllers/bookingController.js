import { booking, room } from "../models/index.js";
import bookingValidator from "../validators/bookingValidator.js";

export async function getBookings(req, res) {
  try {
    const bookings = await booking.findAll();
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ error: "internal server error" });
    console.error(error);
  }
}

export async function createBooking(req, res) {
  try {
    const result = bookingValidator.safeParse(req.body);
    if (!result.success) {
      return res.status(400).json(result.error.issues);
    }
    const foundRoom = await room.findByPk(result.data.roomId);
    if (!foundRoom) {
      return res.status(404).json({ error: "Room Not Found" });
    }
    if (result.data.numberOfPlayers > foundRoom.maxPlayers) {
      return res.status(400).json({ error: "Too many players" });
    }
    const existingBooking = await booking.findOne({
      where: {
        roomId: result.data.roomId,
        bookingDate: result.data.bookingDate,
      },
    });
  } catch (error) {
    res.status(500).json({ error: "internal server error" });
    console.error(error);
  }
}
