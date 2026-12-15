const dbConfig = require("../config/db.config.js");
const Sequelize = require("sequelize");

const sequelize = new Sequelize(dbConfig.DB, dbConfig.USER, dbConfig.PASSWORD, {
  host: dbConfig.HOST,
  dialect: dbConfig.dialect,
  operatorsAliases: false,
  define: {
    underscored: true,
  },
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

// модели
db.goodsGroup = require("./goods-group.model.js")(sequelize, Sequelize);
db.goods = require("./goods.model.js")(sequelize, Sequelize);
db.priceList = require("./price-list.model.js")(sequelize, Sequelize);
db.goodsInPriceList = require("./goods-in-price-list.model.js")(sequelize, Sequelize);
db.sale = require("./sale.model.js")(sequelize, Sequelize);
db.goodsInSale = require("./goods-in-sale.model.js")(sequelize, Sequelize);

// связи
db.goodsGroup.hasMany(db.goods, { foreignKey: 'goodsGroupId' });
db.goods.belongsTo(db.goodsGroup, { foreignKey: 'goodsGroupId' });

db.priceList.hasMany(db.goodsInPriceList, { foreignKey: 'priceListId' });
db.goodsInPriceList.belongsTo(db.priceList, { foreignKey: 'priceListId' });

db.goods.hasMany(db.goodsInPriceList, { foreignKey: 'goodsId' });
db.goodsInPriceList.belongsTo(db.goods, { foreignKey: 'goodsId' });

db.priceList.hasMany(db.sale, { foreignKey: 'priceListId' });
db.sale.belongsTo(db.priceList, { foreignKey: 'priceListId' });

db.goods.hasMany(db.goodsInSale, { foreignKey: 'goodsId' });
db.goodsInSale.belongsTo(db.goods, { foreignKey: 'goodsId' });

db.sale.hasMany(db.goodsInSale, { foreignKey: 'saleId' });
db.goodsInSale.belongsTo(db.sale, { foreignKey: 'saleId' });

// дополнительные модели
require('./references.model.js')(db);
db.pricelist = require("./pricelist.model.js")(sequelize, Sequelize);

module.exports = db;