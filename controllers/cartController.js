const pool = require('../config/db');

const getCart = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT c.id, c.quantity, p.id as product_id, p.name, p.price, p.old_price, p.discount, p.image
       FROM cart c
       JOIN products p ON c.product_id = p.id
       WHERE c.user_id = $1`,
      [req.user.id]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ message: 'Server xatosi.' });
  }
};

const addToCart = async (req, res) => {
  try {
    const { product_id, quantity = 1 } = req.body;

    const existing = await pool.query(
      'SELECT id, quantity FROM cart WHERE user_id=$1 AND product_id=$2',
      [req.user.id, product_id]
    );

    if (existing.rows.length > 0) {
     
      const result = await pool.query(
        'UPDATE cart SET quantity=quantity+$1 WHERE user_id=$2 AND product_id=$3 RETURNING *',
        [quantity, req.user.id, product_id]
      );
      return res.json({ message: 'Miqdor yangilandi!', item: result.rows[0] });
    }

    const result = await pool.query(
      'INSERT INTO cart (user_id, product_id, quantity) VALUES ($1, $2, $3) RETURNING *',
      [req.user.id, product_id, quantity]
    );
    res.status(201).json({ message: 'Savatchaga qo\'shildi!', item: result.rows[0] });
  } catch (err) {
    res.status(500).json({ message: 'Server xatosi.' });
  }
};

const updateCartItem = async (req, res) => {
  try {
    const { id } = req.params;
    const { quantity } = req.body;

    if (quantity < 1) {
      await pool.query('DELETE FROM cart WHERE id=$1 AND user_id=$2', [id, req.user.id]);
      return res.json({ message: 'O\'chirildi.' });
    }

    const result = await pool.query(
      'UPDATE cart SET quantity=$1 WHERE id=$2 AND user_id=$3 RETURNING *',
      [quantity, id, req.user.id]
    );
    res.json({ message: 'Yangilandi!', item: result.rows[0] });
  } catch (err) {
    res.status(500).json({ message: 'Server xatosi.' });
  }
};

const removeFromCart = async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query('DELETE FROM cart WHERE id=$1 AND user_id=$2', [id, req.user.id]);
    res.json({ message: 'Savatchadan o\'chirildi!' });
  } catch (err) {
    res.status(500).json({ message: 'Server xatosi.' });
  }
};

const clearCart = async (req, res) => {
  try {
    await pool.query('DELETE FROM cart WHERE user_id=$1', [req.user.id]);
    res.json({ message: 'Savatcha tozalandi!' });
  } catch (err) {
    res.status(500).json({ message: 'Server xatosi.' });
  }
};

module.exports = { getCart, addToCart, updateCartItem, removeFromCart, clearCart };
