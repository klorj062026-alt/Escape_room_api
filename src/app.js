import express from "express";
import roomRoutes from "./routes/roomRoutes.js";
import booking from "./routes/bookingRoutes.js";

const app = express();
app.use(express.json());
app.use("/api/rooms", roomRoutes);

app.use("/api/bookings", booking);

export default app;
