module.exports = (sequelize, Sequelize) => {
  const Goods = sequelize.define("goods", {
    name: {
      type: Sequelize.STRING,
      allowNull: false
    },
    article: {
      type: Sequelize.STRING
    },
    goodsGroupId: {
      type: Sequelize.INTEGER
    },
    certificateNumber: {
      type: Sequelize.STRING
    },
    description: {
      type: Sequelize.STRING
    }
  });

  return Goods;
};