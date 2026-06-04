const pool = require('../config/db');

// Barcha kategoriyalar
const getCategories = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM categories ORDER BY id');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ message: 'Server xatosi.' });
  }
};

const createCategory = async (req, res) => {
  try {
    const { name, icon } = req.body;
    if (!name) return res.status(400).json({ message: 'Nom majburiy.' });

    const result = await pool.query(
      'INSERT INTO categories (name, icon) VALUES ($1, $2) RETURNING *',
      [name, icon || null]
    );
    res.status(201).json({ message: 'Kategoriya qo\'shildi!', category: result.rows[0] });
  } catch (err) {
    res.status(500).json({ message: 'Server xatosi.' });
  }
};

// Kategoriya o'chirish (admin)
const deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query('DELETE FROM categories WHERE id=$1', [id]);
    res.json({ message: 'Kategoriya o\'chirildi!' });
  } catch (err) {
    res.status(500).json({ message: 'Server xatosi.' });
  }
};

module.exports = { getCategories, createCategory, deleteCategory };
