const pool = require("../config/db");

class Cart {
  static async getByUserId(userId) {
    const result = await pool.query(
      `SELECT c.id, c.quantity,
              p.id AS product_id,
              p.name,
              p.price,
              p.old_price,
              p.discount,
              p.image
       FROM cart c
       JOIN products p ON c.product_id = p.id
       WHERE c.user_id = $1`,
      [userId]
    );

    return result.rows;
  }

  static async findItem(userId, productId) {
    const result = await pool.query(
      "SELECT * FROM cart WHERE user_id = $1 AND product_id = $2",
      [userId, productId]
    );

    return result.rows[0];
  }

  static async create(userId, productId, quantity) {
    const result = await pool.query(
      `INSERT INTO cart(user_id, product_id, quantity)
       VALUES($1,$2,$3)
       RETURNING *`,
      [userId, productId, quantity]
    );

    return result.rows[0];
  }

  static async increaseQuantity(userId, productId, quantity) {
    const result = await pool.query(
      `UPDATE cart
       SET quantity = quantity + $1
       WHERE user_id = $2 AND product_id = $3
       RETURNING *`,
      [quantity, userId, productId]
    );

    return result.rows[0];
  }

  static async updateQuantity(id, userId, quantity) {
    const result = await pool.query(
      `UPDATE cart
       SET quantity = $1
       WHERE id = $2 AND user_id = $3
       RETURNING *`,
      [quantity, id, userId]
    );

    return result.rows[0];
  }

  static async delete(id, userId) {
    await pool.query(
      "DELETE FROM cart WHERE id = $1 AND user_id = $2",
      [id, userId]
    );
  }

  static async clear(userId) {
    await pool.query(
      "DELETE FROM cart WHERE user_id = $1",
      [userId]
    );
  }
}

module.exports = Cart;