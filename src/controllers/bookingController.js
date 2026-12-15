import { booking, room } from "../models/index.js";
import bookingValidator from "../validators/bookingValidator.js";

export async function getBookings(req, res, next) {
  try {
    const bookings = await booking.findAll();
    res.json(bookings);
  } catch (error) {
    next(error);
  }
}

export async function createBooking(req, res, next) {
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
    if (existingBooking) {
      return res.status(409).json({ error: "Room is already booked!" });
    }
    const newBooking = await booking.create(result.data);
    return res.status(201).json(newBooking);
  } catch (error) {
    next(error);
  }
}

export async function getBookingId(req, res, next) {
  try {
    const { id } = req.params;
    const bookingById = await booking.findByPk(id);
    if (!bookingById) {
      return res.status(404).json({ error: "Booking not found" });
    }
    return res.json(bookingById);
  } catch (error) {
    next(error);
  }
}

export async function deleteBooking(req, res, next) {
  try {
    const { id } = req.params;
    const deletedBooking = await booking.destroy({ where: { id } });
    if (!deletedBooking) {
      return res.status(404).json({ error: "Booking not found" });
    }
    return res.status(204).send();
  } catch (error) {
    next(error);
  }
}
