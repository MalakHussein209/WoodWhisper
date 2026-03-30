import mysql from "mysql2"
import dotenv from "dotenv"

dotenv.config()

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
})

pool.getConnection((error, connection) => {
  if (error) {
    if (error.code === 'PROTOCOL_CONNECTION_LOST') {
      console.log('❌ Database connection was closed.')
    }
    if (error.code === 'ER_CON_COUNT_ERROR') {
      console.log('❌ Database has too many connections.')
    }
    if (error.code === 'ER_ACCESS_DENIED_ERROR') {
      console.log('❌ Database access denied - Check your username/password!')
    }
    if (error.code === 'ER_BAD_DB_ERROR') {
      console.log('❌ Database does not exist - Check DB_NAME in .env!')
    }
  }
  if (connection) {
    connection.release()
    console.log('✅ Database connected successfully!')
  }
  return
})
