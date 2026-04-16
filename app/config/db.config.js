// app/config/db.config.js
import { Sequelize } from "sequelize"; //Sequalize V6 used

const sequelize = new Sequelize(
  "testdb",     // database name
  "postgres",   // username
  "123",        // password
  {
    host: "localhost",
    port: 5432,
    dialect: "postgres",
    logging: false
  }
);

export default sequelize;