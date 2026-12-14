const dbConfig = require("../config/db.config.js");
const Sequelize = require("sequelize");

// 1. Инициализация Sequelize
const sequelize = new Sequelize(dbConfig.DB, dbConfig.USER, dbConfig.PASSWORD, {
  host: dbConfig.HOST,
  dialect: dbConfig.dialect,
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

// 2. Регистрация всех моделей
db.goodsGroup = require("./goods-group.model.js")(sequelize, Sequelize);
db.goods = require("./goods.model.js")(sequelize, Sequelize);
db.priceList = require("./price-list.model.js")(sequelize, Sequelize);
db.goodsInPriceList = require("./goods-in-price-list.model.js")(sequelize, Sequelize);
db.sale = require("./sale.model.js")(sequelize, Sequelize);
db.goodsInSale = require("./goods-in-sale.model.js")(sequelize, Sequelize);

// 3. Настройка связей (Ассоциаций)
// Группа товаров -> Товары (1:N)
db.goodsGroup.hasMany(db.goods, { foreignKey: 'goodsGroupId' });
db.goods.belongsTo(db.goodsGroup, { foreignKey: 'goodsGroupId' });

// Список цен -> Товары в списке цен (1:N)
db.priceList.hasMany(db.goodsInPriceList, { foreignKey: 'priceListId' });
db.goodsInPriceList.belongsTo(db.priceList, { foreignKey: 'priceListId' });

// Товар -> Товары в списке цен (1:N)
db.goods.hasMany(db.goodsInPriceList, { foreignKey: 'goodsId' });
db.goodsInPriceList.belongsTo(db.goods, { foreignKey: 'goodsId' });

// Список цен -> Продажи (1:N)
db.priceList.hasMany(db.sale, { foreignKey: 'priceListId' });
db.sale.belongsTo(db.priceList, { foreignKey: 'priceListId' });

// Товар -> Товары в продаже (1:N)
db.goods.hasMany(db.goodsInSale, { foreignKey: 'goodsId' });
db.goodsInSale.belongsTo(db.goods, { foreignKey: 'goodsId' });

// Продажа -> Товары в продаже (1:N)
db.sale.hasMany(db.goodsInSale, { foreignKey: 'saleId' });
db.goodsInSale.belongsTo(db.sale, { foreignKey: 'saleId' });

module.exports = db;



require('./references.model.js')(db);
db.pricelist = require("./pricelist.model.js")(sequelize, Sequelize);