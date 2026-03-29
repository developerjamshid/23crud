const { Sequelize } = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    dialect: 'postgres',

    logging: false, //  LOG LARNI O‘CHIRADI
  }
);

// TEST CONNECTION (foydali)
sequelize.authenticate()
  .then(() => console.log("DB ulandi"))
  .catch(err => console.error("DB ulanishda xato:", err));

module.exports = sequelize;