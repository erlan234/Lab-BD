const { DataTypes } = require('sequelize');

module.exports = (sequelize, Sequelize) => {
  const PricelistGoods = sequelize.define("pricelistgoods", {
    price: {
      type: DataTypes.DOUBLE,
    },
    priceList: {
      type: Sequelize.INTEGER, // FK на pricelists
    },
    goods: {
      type: Sequelize.INTEGER, // FK на goods
    },
  });

  return PricelistGoods;
};

db.pricelistGoods = require("./pricelistgoods.model.js")(sequelize, Sequelize);

db.pricelistGoods.belongsTo(db.pricelist, { foreignKey: 'priceList' });
db.pricelistGoods.belongsTo(db.goods, { foreignKey: 'goods' });