module.exports = app => {
  const goodsgroup = require("../controllers/goodsgroup.controller.js");
  var router = require("express").Router();

  // Create
  router.post("/", goodsgroup.create);
  // Retrieve all
  router.get("/", goodsgroup.findAll);
  // Retrieve one
  router.get("/:id", goodsgroup.findOne);
  // Update
  router.put("/:id", goodsgroup.update);
  // Delete one
  router.delete("/:id", goodsgroup.delete);
  // Delete all
  router.delete("/", goodsgroup.deleteAll);

  // Регистрация маршрута
  app.use('/api/goodsgroups', router);
};