const express = require('express');
const pool = require('../db');

const router = express.Router();

router.get('/products', async (req, res) => {
  try {
    const search = (req.query.search || '').trim();

    if (search) {
      const result = await pool.query(
        `
        SELECT *
        FROM products
        WHERE
          LOWER(name) LIKE LOWER($1)
          OR LOWER(COALESCE(description, '')) LIKE LOWER($1)
          OR LOWER(COALESCE(category, '')) LIKE LOWER($1)
          OR LOWER(COALESCE(sizes, '')) LIKE LOWER($1)
        ORDER BY id DESC
        `,
        [`%${search}%`]
      );

      return res.json({ products: result.rows });
    }

    const result = await pool.query(
      'SELECT * FROM products ORDER BY id DESC'
    );

    res.json({ products: result.rows });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Ошибка загрузки товаров' });
  }
});

module.exports = router;