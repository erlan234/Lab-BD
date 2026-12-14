const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const app = express();

var corsOptions = {
  origin: "http://localhost:8081"
};

app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Подключение к базе данных
const db = require("./app/models");

db.sequelize.sync({ force: true })
  .then(() => {
    console.log("=== УСПЕХ: Synced db. ===");
  })
  .catch((err) => {
    console.log("=== ОШИБКА ПОДКЛЮЧЕНИЯ К БД ===");
    console.log("Имя ошибки:", err.name);
    console.log("Код ошибки:", err.parent ? err.parent.code : 'нет кода');
    console.log("Сообщение:", JSON.stringify(err.message));
    console.log("===============================");
  });

// Простой маршрут
app.get("/", (req, res) => {
  res.json({ message: "Welcome to trade-app application." });
});

// Подключение маршрутов
require("./app/routes/goodsgroup.routes.js")(app);

// Запуск сервера
const PORT = process.env.PORT || 8080;

// ВАЖНО: '0.0.0.0' добавлен, чтобы Docker пробрасывал порт наружу
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server is running on port ${PORT}.`);
});



