import express from "express"
import { register } from "../Controllers/authController.js"

const router = express.Router()

router.post("/register_user", register)

export default router