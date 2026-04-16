import express from "express";
import cors from "cors";
import sequelize from "./app/config/db.config.js";
import Role from "./app/models/role.model.js";

import authRoutes from "./app/routes/auth.routes.js";
import userRoutes from "./app/routes/user.routes.js";

const app = express();
const PORT = process.env.PORT || 8080;

// CORS
app.use(cors({
  origin: "http://localhost:8081"
}));

//  Body parsing
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//  Test route
app.get("/", (req, res) => {
  res.json({ message: "API is running 🚀" });
});

//  Routes
app.use("/api/auth", authRoutes);
app.use("/api/test", userRoutes);

//  DB connection + sync
async function startServer() {
  try {
    await sequelize.authenticate();
    console.log(" Database connected");

    await sequelize.sync(); //  no force in production

    await initialRoles();

    app.listen(PORT, () => {
      console.log(` Server running on port ${PORT}`);
    });

  } catch (err) {
    console.error(" Error starting server:", err);
  }
}

//  seed roles
async function initialRoles() {
  const count = await Role.count();

  if (count === 0) {
    await Role.bulkCreate([
      { id: 1, name: "user" },
      { id: 2, name: "moderator" },
      { id: 3, name: "admin" }
    ]);

    console.log(" Roles initialized");
  }
}

startServer();