module.exports = app => {
  const goodsgroup = require("../controllers/goodsgroup.controller.js");
  var router = require("express").Router();

  /**
   * @swagger
   * components:
   *   schemas:
   *     GoodsGroup:
   *       type: object
   *       properties:
   *         id:
   *           type: integer
   *           example: 1
   *         name:
   *           type: string
   *           example: Group 1
   *         description:
   *           type: string
   *           example: Description of group
   *         baseGoodsGroup:
   *           type: integer
   *           example: 1
   */

  /**
   * @swagger
   * /api/goodsgroups:
   *   post:
   *     summary: Create a new goods group
   *     tags: [GoodsGroups]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/GoodsGroup'
   *     responses:
   *       200:
   *         description: Goods group created
   *       400:
   *         description: Name cannot be empty
   */
  router.post("/", goodsgroup.create);

  /**
   * @swagger
   * /api/goodsgroups:
   *   get:
   *     summary: Retrieve a list of goods groups
   *     tags: [GoodsGroups]
   *     responses:
   *       200:
   *         description: A list of goods groups
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/GoodsGroup'
   */
  router.get("/", goodsgroup.findAll);

  /**
   * @swagger
   * /api/goodsgroups/{id}:
   *   get:
   *     summary: Retrieve a single goods group by id
   *     tags: [GoodsGroups]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: A single goods group
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/GoodsGroup'
   *       404:
   *         description: Goods group not found
   */
  router.get("/:id", goodsgroup.findOne);

  /**
   * @swagger
   * /api/goodsgroups/{id}:
   *   put:
   *     summary: Update a goods group by id
   *     tags: [GoodsGroups]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/GoodsGroup'
   *     responses:
   *       200:
   *         description: Goods group updated
   *       404:
   *         description: Goods group not found
   */
  router.put("/:id", goodsgroup.update);

  /**
   * @swagger
   * /api/goodsgroups/{id}:
   *   delete:
   *     summary: Delete a goods group by id
   *     tags: [GoodsGroups]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: Goods group deleted
   *       404:
   *         description: Goods group not found
   */
  router.delete("/:id", goodsgroup.delete);

  /**
   * @swagger
   * /api/goodsgroups:
   *   delete:
   *     summary: Delete all goods groups
   *     tags: [GoodsGroups]
   *     responses:
   *       200:
   *         description: All goods groups deleted
   */
  router.delete("/", goodsgroup.deleteAll);

  app.use('/api/goodsgroups', router);
};