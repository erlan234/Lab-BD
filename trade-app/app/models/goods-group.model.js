module.exports = (sequelize, Sequelize) => {
  const GoodsGroup = sequelize.define("goodsGroup", {
    name: {
      type: Sequelize.STRING,
      allowNull: false
    },
    description: {
      type: Sequelize.STRING
    },
    baseGoodsGroup: {
      type: Sequelize.INTEGER
    }
  });

  // Рекурсивная связь (группа входит в группу)
  GoodsGroup.belongsTo(GoodsGroup, { foreignKey: 'baseGoodsGroup', as: 'parentGroup' });

  return GoodsGroup;
};