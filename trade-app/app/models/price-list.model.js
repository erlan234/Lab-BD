module.exports = (sequelize, Sequelize) => {
  const PriceList = sequelize.define("priceList", {
    name: { type: Sequelize.STRING, allowNull: false },
    priceListCategory: { type: Sequelize.STRING },
    date: { type: Sequelize.DATE }
  });
  return PriceList;
};