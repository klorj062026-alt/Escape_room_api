import app from "./src/app.js";
import sequelizeEscapeRoomDB from "./src/config/database.js";

sequelizeEscapeRoomDB
  .authenticate()
  .then(() => {
    app.listen(3000, () => console.log("Server is running on port 3000"));

    console.log("Connected to the database");
  })

  .catch((err) => console.error("Error connecting to the database:", err));
