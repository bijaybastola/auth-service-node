import sequelize from "../config/db.config.js";
import User from "./user.model.js";
import Role from "./role.model.js";

// associations
User.belongsToMany(Role, { through: "user_roles" });
Role.belongsToMany(User, { through: "user_roles" });

export {
  sequelize,
  User,
  Role
};