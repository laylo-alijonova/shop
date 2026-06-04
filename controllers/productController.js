const pool = require('../config/db');

// Barcha mahsulotlarni olish
const getProducts = async (req, res) => {
  try {
    const { category_id, search, limit = 20, offset = 0 } = req.query;

    let query = `
      SELECT p.*, c.name as category_name
      FROM products p
      LEFT JOIN categories c ON p.category_id = c.id
      WHERE 1=1
    `;
    const params = [];

    if (category_id) {
      params.push(category_id);
      query += ` AND p.category_id = $${params.length}`;
    }

    if (search) {
      params.push(`%${search}%`);
      query += ` AND p.name ILIKE $${params.length}`;
    }

    params.push(limit, offset);
    query += ` ORDER BY p.created_at DESC LIMIT $${params.length - 1} OFFSET $${params.length}`;

    const result = await pool.query(query, params);
    const count = await pool.query('SELECT COUNT(*) FROM products');

    res.json({
      products: result.rows,
      total: parseInt(count.rows[0].count)
    });
  } catch (err) {
    console.error('getProducts xatosi:', err);
    res.status(500).json({ message: 'Server xatosi.' });
  }
};

// Bitta mahsulot
const getProductById = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      `SELECT p.*, c.name as category_name
       FROM products p
       LEFT JOIN categories c ON p.category_id = c.id
       WHERE p.id = $1`,
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Mahsulot topilmadi.' });
    }

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ message: 'Server xatosi.' });
  }
};

// Mahsulot qo'shish (admin)
const createProduct = async (req, res) => {
  try {
    const { name, price, old_price, discount, image, rating, reviews, category_id } = req.body;

    if (!name || !price || !image) {
      return res.status(400).json({ message: 'Nom, narx va rasm majburiy.' });
    }

    const result = await pool.query(
      `INSERT INTO products (name, price, old_price, discount, image, rating, reviews, category_id)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *`,
      [name, price, old_price || null, discount || 0, image, rating || 4.5, reviews || 0, category_id || null]
    );

    res.status(201).json({
      message: 'Mahsulot muvaffaqiyatli qo\'shildi!',
      product: result.rows[0]
    });
  } catch (err) {
    console.error('createProduct xatosi:', err);
    res.status(500).json({ message: 'Server xatosi.' });
  }
};

// Mahsulotni yangilash (admin)
const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, price, old_price, discount, image, rating, reviews, category_id } = req.body;

    const result = await pool.query(
      `UPDATE products
       SET name=$1, price=$2, old_price=$3, discount=$4, image=$5, rating=$6, reviews=$7, category_id=$8
       WHERE id=$9 RETURNING *`,
      [name, price, old_price, discount, image, rating, reviews, category_id, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Mahsulot topilmadi.' });
    }

    res.json({ message: 'Mahsulot yangilandi!', product: result.rows[0] });
  } catch (err) {
    res.status(500).json({ message: 'Server xatosi.' });
  }
};

// Mahsulotni o'chirish (admin)
const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('DELETE FROM products WHERE id=$1 RETURNING id', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Mahsulot topilmadi.' });
    }

    res.json({ message: 'Mahsulot o\'chirildi!' });
  } catch (err) {
    res.status(500).json({ message: 'Server xatosi.' });
  }
};

module.exports = { getProducts, getProductById, createProduct, updateProduct, deleteProduct };
