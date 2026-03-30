import express from 'express'
import db from '../db.js'

const router = express.Router()

// GET ALL
router.get('/', async (req, res) => {
    try {
        const sql = 'SELECT * FROM `products`'
        const [data] = await db.query(sql)
        res.json({ message: 'Data retrieved successfully', data })
    } catch (err) {
        console.log(err)
        res.status(500).json({ message: "Error retrieving data", error: err.message })
    }
})

// GET BY ID
router.get('/:id', async (req, res) => {
    try {
        const id = req.params.id
        const sql = 'SELECT * FROM products WHERE id = ?'
        const [result] = await db.query(sql, [id])
        
        if (result.length === 0) {
            return res.status(404).json({ message: "Product not found" })
        }
        
        res.json({ data: result[0] })
    } catch (err) {
        console.log(err)
        res.status(500).json({ error: err.message })
    }
})

// INSERT
router.post('/', (req, res) => {
    const sql = 'INSERT INTO `products`(`title`, `category`, `description`, `price`, `image`) VALUES (?)'

    const value = [
        req.body.title,
        req.body.category,
        req.body.description,
        req.body.price,
        req.body.image
    ]

    db.query(sql, [value], (err, data) => {
        if (err) {
            console.log(err)
            return res.json({ message: "Couldn't insert data", err })
        } else {
            return res.json({ message: "Data inserted successfully", data })
        }
    })
})

// UPDATE
router.put('/:id', (req, res) => {
    const productId = req.params.id

    const sql = 'UPDATE `products` SET `title`=?,`category`=?,`description`=?,`price`=?,`image`=? WHERE id=?'

    const value = [
        req.body.title,
        req.body.category,
        req.body.description,
        req.body.price,
        req.body.image
    ]

    db.query(sql, [...value, productId], (err, data) => {
        if (err) {
            console.log(err)
            return res.json({ message: "Couldn't update data", err })
        } else {
            return res.json({ message: "Data updated successfully", data })
        }
    })
})

// DELETE
router.delete('/:id', (req, res) => {
    const productId = req.params.id
    const sql = 'DELETE FROM `products` WHERE id=?'

    db.query(sql, [productId], (err, data) => {
        if (err) {
            console.log(err)
            return res.json({ message: "Couldn't delete data", err })
        } else {
            return res.json({ message: "Data deleted successfully", data })
        }
    })
})

export default router