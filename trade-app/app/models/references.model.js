module.exports = (db) => {
  // GoodsGroup ссылается сам на себя (иерархия групп)
  db.goodsGroup.belongsTo(db.goodsGroup, { foreignKey: 'baseGoodsGroup' });


db.goods.belongsTo(db.goodsGroup, { 
    foreignKey: 'goodsGroup', 
    as: 'group' // <-- Добавляем это! Можно назвать 'group', 'goodGroup', как угодно
});
};


