const { DataTypes } = require('sequelize');

module.exports = (sequelize, Sequelize) => {
  const PurchaseGoods = sequelize.define("purchasegoods", {
    amount: {
      type: DataTypes.DOUBLE,
    },
    purchaseId: {
      type: DataTypes.INTEGER, // FK на purchases
    },
    goods: {
      type: Sequelize.INTEGER, // FK на goods
    },
  });

  return PurchaseGoods;
};

db.purchaseGoods = require("./purchasegoods.model.js")(sequelize, Sequelize);
db.purchaseGoods.belongsTo(db.purchase, { foreignKey: 'purchaseId' });
db.purchaseGoods.belongsTo(db.goods, { foreignKey: 'goods' });