import { DataTypes } from "sequelize";
import sequelize from "../config/db.config.js";

const Role = sequelize.define("roles", {
  name: {
    type: DataTypes.STRING
  }
});

export default Role;