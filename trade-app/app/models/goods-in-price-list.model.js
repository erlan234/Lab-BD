module.exports = (sequelize, Sequelize) => {
  const GoodsInPriceList = sequelize.define("goodsInPriceList", {
    priceListId: { type: Sequelize.INTEGER, primaryKey: true },
    goodsId: { type: Sequelize.INTEGER, primaryKey: true },
    price: { type: Sequelize.DECIMAL(10, 2) }
  }, { timestamps: false });
  return GoodsInPriceList;
};