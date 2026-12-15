const db = require("../models");
const Goods = db.goods;
const { QueryTypes } = require("sequelize");

// создание товара
exports.create = (req, res) => {
  if (!req.body.name) {
    res.status(400).send({ message: "Content can not be empty!" });
    return;
  }
  const goods = {
    name: req.body.name,
    article: req.body.article,
    goodsGroup: req.body.goodsGroup,
    description: req.body.description,
  };
  Goods.create(goods)
    .then(data => res.send(data))
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while creating the Goods."
      });
    });
};

// все товары
exports.findAll = (req, res) => {
  Goods.findAll()
    .then(data => res.send(data))
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while retrieving goods."
      });
    });
};

// один товар по id
exports.findOne = (req, res) => {
  const id = req.params.id;
  Goods.findByPk(id)
    .then(data => {
      if (data) res.send(data);
      else res.status(404).send({ message: `Cannot find Goods with id=${id}.` });
    })
    .catch(err => {
      res.status(500).send({ message: "Error retrieving Goods with id=" + id });
    });
};

// обновление
exports.update = (req, res) => {
  const id = req.params.id;
  Goods.update(req.body, { where: { id: id } })
    .then(num => {
      if (num == 1) res.send({ message: "Goods was updated successfully." });
      else res.send({ message: `Cannot update Goods with id=${id}.` });
    })
    .catch(err => {
      res.status(500).send({ message: "Error updating Goods with id=" + id });
    });
};

// удаление
exports.delete = (req, res) => {
  const id = req.params.id;
  Goods.destroy({ where: { id: id } })
    .then(num => {
      if (num == 1) res.send({ message: "Goods was deleted successfully!" });
      else res.send({ message: `Cannot delete Goods with id=${id}.` });
    })
    .catch(err => {
      res.status(500).send({ message: "Could not delete Goods with id=" + id });
    });
};

// === методы из лабы ===

// название группы товара
exports.getGoodsGroupName = (req, res) => {
  const id = req.params.id;
  db.sequelize.query(
    `SELECT gg.name FROM goods_groups gg LEFT JOIN goods g ON gg.id = g.goods_group WHERE g.id = ${id}`,
    { type: QueryTypes.SELECT }
  )
    .then(result => {
      res.send({ name: result[0] ? result[0].name : null });
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while getting goodsgroup name."
      });
    });
};

// полная запись группы
exports.getGoodsGroup = (req, res) => {
  const id = req.params.id;
  db.sequelize.query(
    `SELECT gg.* FROM goods_groups gg LEFT JOIN goods g ON gg.id = g.goods_group WHERE g.id = ${id}`,
    {
      model: db.goodsGroup,
      mapToModel: true,
      type: QueryTypes.SELECT,
    }
  )
    .then(result => {
      res.send(result[0]);
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while getting goodsgroup."
      });
    });
};




exports.getGoodsGroup = (req, res) => {
  const id = req.params.id;
  db.sequelize.query(
    `SELECT gg.* FROM goods_groups gg LEFT JOIN goods g ON gg.id = g.goods_group WHERE g.id = ${id}`,
    {
      model: db.goodsGroup,
      mapToModel: true,
      type: QueryTypes.SELECT,
    }
  )
    .then(result => {
      console.log(JSON.stringify(result[0]));
      res.send(result[0]);
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while getting goodsgroup."
      });
    });
};
// 1. Товары по группе
exports.getGoodsByGroup = (req, res) => {
  const id = req.params.id;
  db.sequelize.query(
    'SELECT g.* FROM goods g WHERE g.goods_group = :id',
    {
      replacements: { id: id },
      model: db.goods,
      mapToModel: true,
      type: QueryTypes.SELECT,
    }
  )
    .then(result => res.send(result))
    .catch(err => res.status(500).send({ message: err.message }));
};

// 2. Количество товаров в группе
exports.countGoodsInGroup = (req, res) => {
  const id = req.params.id;
  db.sequelize.query(
    'SELECT COUNT(*)::int AS count FROM goods WHERE goods_group = :id',
    {
      replacements: { id: id },
      type: QueryTypes.SELECT,
    }
  )
    .then(result => res.send(result[0]))
    .catch(err => res.status(500).send({ message: err.message }));
};

// 3. Группа по названию
exports.getGroupByName = (req, res) => {
  const name = req.params.name;
  db.sequelize.query(
    'SELECT * FROM goods_groups WHERE name = :name',
    {
      replacements: { name: name },
      model: db.goodsGroup,
      mapToModel: true,
      type: QueryTypes.SELECT,
    }
  )
    .then(result => res.send(result))
    .catch(err => res.status(500).send({ message: err.message }));
};

// 4. Товары дороже цены
exports.getGoodsByPrice = (req, res) => {
  const price = req.params.price;
  db.sequelize.query(
    'SELECT g.* FROM goods g JOIN goods_in_price_lists gipl ON gipl.goods_id = g.id WHERE gipl.price > :price',
    {
      replacements: { price: price },
      model: db.goods,
      mapToModel: true,
      type: QueryTypes.SELECT,
    }
  )
    .then(result => res.send(result))
    .catch(err => res.status(500).send({ message: err.message }));
};

// 5. Продажи по товару
exports.getSalesByGoods = (req, res) => {
  const id = req.params.id;
  db.sequelize.query(
    'SELECT s.* FROM sales s JOIN goods_in_sales gis ON gis.sale_id = s.id WHERE gis.goods_id = :id',
    {
      replacements: { id: id },
      model: db.sale,
      mapToModel: true,
      type: QueryTypes.SELECT,
    }
  )
    .then(result => res.send(result))
    .catch(err => res.status(500).send({ message: err.message }));
};

// 6. Списки цен после даты
exports.getPriceListsAfter = (req, res) => {
  const date = req.params.date;
  db.sequelize.query(
    'SELECT * FROM price_lists WHERE date > :date',
    {
      replacements: { date: date },
      model: db.priceList,
      mapToModel: true,
      type: QueryTypes.SELECT,
    }
  )
    .then(result => res.send(result))
    .catch(err => res.status(500).send({ message: err.message }));
};