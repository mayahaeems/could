import express from "express";
import sequelize from "./database.js";
import usersRoutes from "./routes/users.js";

const app = express();

app.use(express.json());
app.use("/uploads", express.static("uploads"));

app.use("/users", usersRoutes);

await sequelize.sync();
console.log("Database synced");

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
