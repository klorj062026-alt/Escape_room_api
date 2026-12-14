import sequelizeEscapeRoomDB from "../config/database.js";
import booking from "./bookings.js";
import room from "./room.js";

room.hasMany(booking, { foreignKey: "roomId" });

booking.belongsTo(room, { foreignKey: "roomId" });

sequelizeEscapeRoomDB;

room;
booking;
