import { Router } from "express";
import {
  getBookings,
  createBooking,
  getBookingId,
  deleteBooking,
} from "../controllers/bookingController.js";

const router = Router();

router.get("/", getBookings);
router.post("/", createBooking);
router.get("/:id", getBookingId);
router.delete("/:id", deleteBooking);
export default router;
