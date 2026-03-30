import express from 'express'
import cors from 'cors'
import ProductRoutes from './Routes/products.js'
import authRoute from './Routes/authRoute.js'
import contactRoute from './Routes/contactRoute.js'
import ordersRoute from './Routes/ordersRoute.js'

const app = express()
const port = 5000

app.use(cors())
app.use(express.json())

app.use('/api/auth', authRoute)
app.use('/api/contact', contactRoute)
app.use('/api/orders', ordersRoute)
app.use('/Images', express.static('Images'))
app.use('/api/products', ProductRoutes)

app.listen(port, () => {
  console.log(`Server is running at port: ${port}`)
})