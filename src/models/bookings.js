import { DataTypes } from "sequelize";
import sequelizeEscapeRoomDB from "../config/database.js";

const booking = sequelizeEscapeRoomDB.define("Booking", {
  customerName: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  bookingDate: {
    type: DataTypes.DATE,
    allowNull: false,
  },
  numberOfPlayers: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
});

export default booking;
