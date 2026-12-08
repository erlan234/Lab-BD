module.exports = (sequelize, Sequelize) => {
  const GoodsInSale = sequelize.define("goodsInSale", {
    goodsId: {
      type: Sequelize.INTEGER,
      primaryKey: true
    },
    saleId: {
      type: Sequelize.INTEGER,
      primaryKey: true
    },
    quantity: {
      type: Sequelize.INTEGER
    }
  }, { timestamps: false });

  return GoodsInSale;
};