import bcrypt from "bcryptjs"
import pool from "../db.js"

export const registerUser=async(user)=>{
    console.log(user)
        try{
            const hashPassword=await bcrypt.hash(user.password,10)

            const query='INSERT INTO `users`(`name`, `email`, `mobile`, `password`) VALUES (?,?,?,?)'
            const values=[user.username,user.email,user.mobile,hashPassword]

            await pool.query(query,values)
            return {success:true,message:'User Register Successfully'}
            
        }catch(error){
            console.error('Registration error:', error);
            return {success:false,message:error.message || 'Failed in Registration... Please try again later'}
        }
}