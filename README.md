# Лаборатория-БД / Trade APP

Учебный проект, показывающий взаимодействие веб-приложения и БД PostgreSQL с использованием ORM Sequelize. Проект предполагает определение БД из 6 таблиц.

## Название и описание проекта

**Trade APP** — REST API для учёта товаров, групп товаров, прайс-листов, закупок и продаж. Проект создан в рамках лабораторных работ по БД и демонстрирует:

- проектирование реляционной БД (6 таблиц);
- работу с PostgreSQL через ORM **Sequelize**;
- построение REST API на **Node.js + Express**;
- документирование API через **Swagger/OpenAPI**;
- запуск в **Docker**.

## Инструкции по установке

Требования: Node.js 20+, Docker, Docker Compose.

```bash
git clone https://github.com/erlan234/Lab-BD.git
cd Lab-BD/trade-app
npm install
```

Запуск через Docker:

```bash
docker compose up -d --build
```

## Использование

После запуска API доступно на `http://localhost:8080`, документация Swagger — на `http://localhost:8080/api-docs`.

Пример запроса:

```bash
curl -X GET "http://localhost:8080/api/goods" -H "accept: application/json"
```

Пример использования через JS:

```js
const axios = require('axios');

axios.get('http://localhost:8080/api/goods')
  .then(res => console.log(res.data));
```

Структура БД:

- `goods` — товары;
- `goods_groups` — группы товаров;
- `price_lists` — прайс-листы;
- `price_list_goods` — товары в прайс-листах;
- `purchases` — закупки;
- `sales` — продажи.

## Вклад (Contributing)

1. Форкните репозиторий.
2. Создайте ветку: `git checkout -b feature/your-feature`.
3. Внесите изменения и закоммитьте: `git commit -m "add feature"`.
4. Отправьте ветку: `git push origin feature/your-feature`.
5. Откройте Pull Request.

## Документация

- Swagger UI: `http://localhost:8080/api-docs`
- OpenAPI-спецификация генерируется автоматически из `app/routes/*.routes.js`.

## Лицензия

ISC (см. `package.json`).

## Контактная информация

Автор: Эрлан Хасанов  
GitHub: https://github.com/erlan234

## Благодарности

- [Express](https://expressjs.com/)
- [Sequelize](https://sequelize.org/)
- [Swagger UI Express](https://www.npmjs.com/package/swagger-ui-express)
- [swagger-jsdoc](https://www.npmjs.com/package/swagger-jsdoc)
<<<<<<< HEAD
- [PostgreSQL](https://www.postgresql.org/)
=======
- [PostgreSQL](https://www.postgresql.org/)
>>>>>>> 5c395b40a51a7d8429d7b47e607806b1dda08987
