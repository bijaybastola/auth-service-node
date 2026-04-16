import { DataTypes } from "sequelize";
import sequelize from "../config/db.config.js";

const User = sequelize.define("users", {
  username: {
    type: DataTypes.STRING,
    allowNull: false
  },
  email: {
    type: DataTypes.STRING,
    unique: true
  },
  password: {
    type: DataTypes.STRING
  }
});

export default User;