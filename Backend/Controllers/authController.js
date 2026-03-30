import UserModel from "../Models/userModel.js"
import { registerUser } from "../services/authservice.js"

export const register = async (req, res) => {
  const { username, mobile, email, password } = req.body

  if (!username || !mobile || !email || !password) {
    return res.status(400).json({
      success: false,
      message: "All fields are required!"
    })
  }
  
  try {
    const user = new UserModel({ username, mobile, email, password })
    
    const response = await registerUser(user)
    console.log(req.body)

    if (response.success) {
      return res.status(200).json(response)
    } else {
      return res.status(400).json(response)
    }
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error"
    })
  }
}