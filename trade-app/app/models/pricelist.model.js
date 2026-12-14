const { DataTypes } = require('sequelize');

module.exports = (sequelize, Sequelize) => {
  const Pricelist = sequelize.define("pricelist", {
    name: {
      type: Sequelize.STRING,
    },
    date: {
      type: DataTypes.DATE, // вспомогательный класс для дат
    },
  });

  return Pricelist;
};