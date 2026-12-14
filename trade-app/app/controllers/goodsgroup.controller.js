const db = require("../models");
const GoodsGroup = db.goodsGroup;

// 1. Создание (Create)
exports.create = (req, res) => {
  if (!req.body.name) {
    res.status(400).send({ message: "Name cannot be empty!" });
    return;
  }
  const goodsGroup = {
    name: req.body.name,
    description: req.body.description,
    baseGoodsGroup: req.body.baseGoodsGroup
  };
  GoodsGroup.create(goodsGroup)
    .then(data => res.send(data))
    .catch(err => res.status(500).send({ message: err.message }));
};

// 2. Получение всех (FindAll)
exports.findAll = (req, res) => {
  GoodsGroup.findAll()
    .then(data => res.send(data))
    .catch(err => res.status(500).send({ message: err.message }));
};

// 3. Получение одного (FindOne)
exports.findOne = (req, res) => {
  const id = req.params.id;
  GoodsGroup.findByPk(id)
    .then(data => {
      if (data) res.send(data);
      else res.status(404).send({ message: `Cannot find GoodsGroup with id=${id}.` });
    })
    .catch(err => res.status(500).send({ message: "Error retrieving GoodsGroup with id=" + id }));
};

// 4. Обновление (Update)
exports.update = (req, res) => {
  const id = req.params.id;
  GoodsGroup.update(req.body, { where: { id: id } })
    .then(num => {
      if (num == 1) res.send({ message: "GoodsGroup was updated successfully." });
      else res.send({ message: `Cannot update GoodsGroup with id=${id}.` });
    })
    .catch(err => res.status(500).send({ message: "Error updating GoodsGroup with id=" + id }));
};

// 5. Удаление одного (Delete)
exports.delete = (req, res) => {
  const id = req.params.id;
  GoodsGroup.destroy({ where: { id: id } })
    .then(num => {
      if (num == 1) res.send({ message: "GoodsGroup was deleted successfully!" });
      else res.send({ message: `Cannot delete GoodsGroup with id=${id}.` });
    })
    .catch(err => res.status(500).send({ message: "Could not delete GoodsGroup with id=" + id }));
};

// 6. Удаление всех (DeleteAll)
exports.deleteAll = (req, res) => {
  GoodsGroup.destroy({ where: {}, truncate: false })
    .then(nums => {
      res.send({ message: `${nums} GoodsGroups were deleted successfully!` });
    })
    .catch(err => res.status(500).send({ message: err.message }));
};