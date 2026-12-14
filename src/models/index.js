import sequelizeEscapeRoomDB from "../config/database.js";
import booking from "./bookings.js";
import room from "./room.js";

room.hasMany(booking, { foreignKey: { name: "roomId", allowNull: false } });

booking.belongsTo(room, { foreignKey: { name: "roomId", allowNull: false } });

export { room, booking, sequelizeEscapeRoomDB };
