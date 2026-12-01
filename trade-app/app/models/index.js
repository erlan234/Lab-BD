const dbConfig = require("../config/db.config.js");
const Sequelize = require("sequelize");

const sequelize = new Sequelize(dbConfig.DB, dbConfig.USER, dbConfig.PASSWORD, {
  host: dbConfig.HOST,
  dialect: dbConfig.dialect,
  port: dbConfig.port, // Добавили порт, так как он указан в конфиге
  operatorsAliases: false,
  pool: {
    max: dbConfig.pool.max,
    min: dbConfig.pool.min,
    acquire: dbConfig.pool.acquire,
    idle: dbConfig.pool.idle
  }
});

const db = {};
db.Sequelize = Sequelize;
db.sequelize = sequelize;

// Обратите внимание: эту строчку мы пока закомментируем, 
// так как файл tutorial.model.js мы создадим на следующем шаге.
 db.tutorials = require("./tutorial.model.js")(sequelize, Sequelize);

module.exports = db;