const express = require("express")
const router = express.Router()
const authMiddleware = require("../middlewares/authMiddleware")
const roleMiddleware = require('../middlewares/roleMiddleware')
const courierController = require("../controller/courierController")

router.get("/courier", courierController.getCouriers)

router.post("/courier", courierController.createCourier)

router.put("/courier/:id", courierController.editCourier)

router.delete("/courier/:id", courierController.deleteCourier)


module.exports = router
