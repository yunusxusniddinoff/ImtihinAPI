const express = require("express")
const router = express.Router()
const authMiddleware = require("../middlewares/authMiddleware")
const roleMiddleware = require('../middlewares/roleMiddleware')
const orderController = require("../controller/orderController")

router.get("/order", orderController.getOrders)

router.post("/order", orderController.createOrder)

router.get("/order/stats", orderController.orderStats)

router.put("/order/:id", orderController.editorder)

router.delete("/order/:id", orderController.deleteOrder)

router.get("/order/:id", orderController.getOneOrder)


module.exports = router

