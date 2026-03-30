import pool from '../db.js'

export const createOrder = async (req, res) => {
  try {
    const { items, totalPrice, shippingAddress } = req.body

    // Validation
    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Cart items are required'
      })
    }

    if (!shippingAddress || !shippingAddress.fullName) {
      return res.status(400).json({
        success: false,
        message: 'Shipping address is required'
      })
    }

    const connection = await pool.getConnection()

    // Create orders table if it doesn't exist
    const createTableQuery = `
      CREATE TABLE IF NOT EXISTS orders (
        id INT PRIMARY KEY AUTO_INCREMENT,
        fullName VARCHAR(100) NOT NULL,
        address VARCHAR(255) NOT NULL,
        city VARCHAR(100) NOT NULL,
        state VARCHAR(100) NOT NULL,
        postalCode VARCHAR(20) NOT NULL,
        country VARCHAR(100) NOT NULL,
        phone VARCHAR(15) NOT NULL,
        totalPrice DECIMAL(10, 2) NOT NULL,
        items JSON NOT NULL,
        status VARCHAR(50) DEFAULT 'pending',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `
    await connection.execute(createTableQuery)

    // Insert order
    const query = `
      INSERT INTO orders (fullName, address, city, state, postalCode, country, phone, totalPrice, items)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `
    const [result] = await connection.execute(query, [
      shippingAddress.fullName,
      shippingAddress.address,
      shippingAddress.city,
      shippingAddress.state,
      shippingAddress.postalCode,
      shippingAddress.country,
      shippingAddress.phone,
      totalPrice,
      JSON.stringify(items)
    ])

    connection.release()

    res.status(200).json({
      success: true,
      message: 'Order created successfully!',
      data: {
        orderId: result.insertId,
        totalPrice,
        shippingAddress,
        itemCount: items.length
      }
    })
  } catch (error) {
    console.error('Order creation error:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to create order',
      error: error.message
    })
  }
}

export const getOrders = async (req, res) => {
  try {
    const connection = await pool.getConnection()
    const [orders] = await connection.execute('SELECT * FROM orders ORDER BY created_at DESC')
    connection.release()

    res.status(200).json({
      success: true,
      data: orders
    })
  } catch (error) {
    console.error('Get orders error:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to fetch orders',
      error: error.message
    })
  }
}
