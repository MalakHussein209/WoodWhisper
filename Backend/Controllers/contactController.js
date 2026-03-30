import pool from '../db.js'

export const submitContact = async (req, res) => {
  try {
    const { name, email, message } = req.body

    // Validation
    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields'
      })
    }

    const connection = await pool.getConnection()

    // Check if contacts table exists, if not create it
    const createTableQuery = `
      CREATE TABLE IF NOT EXISTS contacts (
        id INT PRIMARY KEY AUTO_INCREMENT,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(100) NOT NULL,
        message TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `
    await connection.execute(createTableQuery)

    // Insert contact message
    const query = 'INSERT INTO contacts (name, email, message) VALUES (?, ?, ?)'
    const [result] = await connection.execute(query, [name, email, message])

    connection.release()

    res.status(200).json({
      success: true,
      message: 'Message submitted successfully!',
      data: {
        id: result.insertId,
        name,
        email,
        message
      }
    })
  } catch (error) {
    console.error('Contact submission error:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to submit contact message',
      error: error.message
    })
  }
}
