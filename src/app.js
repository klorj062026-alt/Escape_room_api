import express from "express";
import roomRoutes from "./routes/roomRoutes.js";
import booking from "./routes/bookingRoutes.js";
import errorHandler from "./middleware/errorHandler.js";

const app = express();
app.use(express.json());
app.use("/api/rooms", roomRoutes);

app.use("/api/bookings", booking);
app.use(errorHandler);

export default app;
