const pool = require('../config/db');

// Sevimlilarni olish
const getLiked = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT l.id, p.id as product_id, p.name, p.price, p.old_price, p.discount, p.image, p.rating, p.reviews
       FROM liked l
       JOIN products p ON l.product_id = p.id
       WHERE l.user_id = $1`,
      [req.user.id]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ message: 'Server xatosi.' });
  }
};

// Sevimlilarga qo'shish / olib tashlash (toggle)
const toggleLike = async (req, res) => {
  try {
    const { product_id } = req.body;

    const existing = await pool.query(
      'SELECT id FROM liked WHERE user_id=$1 AND product_id=$2',
      [req.user.id, product_id]
    );

    if (existing.rows.length > 0) {
      await pool.query('DELETE FROM liked WHERE user_id=$1 AND product_id=$2', [req.user.id, product_id]);
      return res.json({ message: 'Sevimlilardan olib tashlandi!', liked: false });
    }

    await pool.query(
      'INSERT INTO liked (user_id, product_id) VALUES ($1, $2)',
      [req.user.id, product_id]
    );
    res.status(201).json({ message: 'Sevimlilarga qo\'shildi!', liked: true });
  } catch (err) {
    res.status(500).json({ message: 'Server xatosi.' });
  }
};

module.exports = { getLiked, toggleLike };
