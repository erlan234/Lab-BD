module.exports = (sequelize, Sequelize) => {
  const Sale = sequelize.define("sale", {
    priceListId: {
      type: Sequelize.INTEGER
    },
    paymentTime: {
      type: Sequelize.DATE
    },
    statementTime: {
      type: Sequelize.DATE
    }
  });

  return Sale;
};