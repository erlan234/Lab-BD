const { DataTypes } = require('sequelize');

module.exports = (sequelize, Sequelize) => {
  const Purchase = sequelize.define("purchase", {
    purchaseDate: {
      type: DataTypes.DATE,
    },
    invoiceDate: {
      type: DataTypes.DATE,
    },
    priceList: {
      type: Sequelize.INTEGER, // FK на pricelists
    },
  });

  return Purchase;
};

db.purchase = require("./purchase.model.js")(sequelize, Sequelize);
db.purchase.belongsTo(db.pricelist, { foreignKey: 'priceList' });