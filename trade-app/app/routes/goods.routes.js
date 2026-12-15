module.exports = app => {
  const goods = require("../controllers/goods.controller.js");

  /**
   * @swagger
   * components:
   *   schemas:
   *     Goods:
   *       type: object
   *       properties:
   *         id:
   *           type: integer
   *           example: 1
   *         name:
   *           type: string
   *           example: goods1
   *         article:
   *           type: string
   *           example: A-12345
   *         goodsGroupId:
   *           type: integer
   *           example: 1
   *         certificateNumber:
   *           type: string
   *           example: CERT-001
   *         description:
   *           type: string
   *           example: Goods 1.1 description
   */

  /**
   * @swagger
   * /api/goods:
   *   post:
   *     summary: Create a new goods
   *     tags: [Goods]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/Goods'
   *     responses:
   *       200:
   *         description: Goods created
   *       400:
   *         description: Name cannot be empty
   */
  app.post("/api/goods", goods.create);

  /**
   * @swagger
   * /api/goods:
   *   get:
   *     summary: Retrieve a list of goods
   *     tags: [Goods]
   *     responses:
   *       200:
   *         description: A list of goods
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/Goods'
   */
  app.get("/api/goods", goods.findAll);

  /**
   * @swagger
   * /api/goods/{id}:
   *   get:
   *     summary: Retrieve a single goods by id
   *     tags: [Goods]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Goods ID
   *     responses:
   *       200:
   *         description: A single goods
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Goods'
   *       404:
   *         description: Goods not found
   */
  app.get("/api/goods/:id", goods.findOne);

  /**
   * @swagger
   * /api/goods/{id}:
   *   put:
   *     summary: Update a goods by id
   *     tags: [Goods]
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
   *             $ref: '#/components/schemas/Goods'
   *     responses:
   *       200:
   *         description: Goods updated
   *       404:
   *         description: Goods not found
   */
  app.put("/api/goods/:id", goods.update);

  /**
   * @swagger
   * /api/goods/{id}:
   *   delete:
   *     summary: Delete a goods by id
   *     tags: [Goods]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: Goods deleted
   *       404:
   *         description: Goods not found
   */
  app.delete("/api/goods/:id", goods.delete);

  /**
   * @swagger
   * /api/goods/{id}/goodsgroupname:
   *   get:
   *     summary: Get goods group name by goods id
   *     tags: [Goods]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: Group name
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *               properties:
   *                 goodsGroupName:
   *                   type: string
   *                   example: Group 1
   */
  app.get("/api/goods/:id/goodsgroupname", goods.getGoodsGroupName);

  /**
   * @swagger
   * /api/goods/{id}/goodsgroup:
   *   get:
   *     summary: Get goods group by goods id
   *     tags: [Goods]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: Goods group
   */
  app.get("/api/goods/:id/goodsgroup", goods.getGoodsGroup);

  // методы п. 7.1
  /**
   * @swagger
   * /api/goodsgroup/{id}/goods:
   *   get:
   *     summary: Get goods by group id
   *     tags: [Goods]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: A list of goods
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/Goods'
   */
  app.get("/api/goodsgroup/:id/goods", goods.getGoodsByGroup);

  /**
   * @swagger
   * /api/goodsgroup/{id}/count:
   *   get:
   *     summary: Count goods in group
   *     tags: [Goods]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: Count of goods
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *               properties:
   *                 count:
   *                   type: integer
   *                   example: 5
   */
  app.get("/api/goodsgroup/:id/count", goods.countGoodsInGroup);

  /**
   * @swagger
   * /api/goodsgroup/name/{name}:
   *   get:
   *     summary: Get group by name
   *     tags: [Goods]
   *     parameters:
   *       - in: path
   *         name: name
   *         required: true
   *         schema:
   *           type: string
   *     responses:
   *       200:
   *         description: Goods group
   */
  app.get("/api/goodsgroup/name/:name", goods.getGroupByName);

  /**
   * @swagger
   * /api/goods/price/{price}:
   *   get:
   *     summary: Get goods by price
   *     tags: [Goods]
   *     parameters:
   *       - in: path
   *         name: price
   *         required: true
   *         schema:
   *           type: number
   *     responses:
   *       200:
   *         description: A list of goods
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/Goods'
   */
  app.get("/api/goods/price/:price", goods.getGoodsByPrice);

  /**
   * @swagger
   * /api/goods/{id}/sales:
   *   get:
   *     summary: Get sales by goods id
   *     tags: [Goods]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: A list of sales
   */
  app.get("/api/goods/:id/sales", goods.getSalesByGoods);

  /**
   * @swagger
   * /api/pricelists/after/{date}:
   *   get:
   *     summary: Get price lists after date
   *     tags: [PriceLists]
   *     parameters:
   *       - in: path
   *         name: date
   *         required: true
   *         schema:
   *           type: string
   *           format: date
   *     responses:
   *       200:
   *         description: A list of price lists
   */
  app.get("/api/pricelists/after/:date", goods.getPriceListsAfter);
};