import express from "express"
import { createOrder, getOrders } from "../Controllers/ordersController.js"

const router = express.Router()

router.post("/create", createOrder)
router.get("/all", getOrders)

export default router
