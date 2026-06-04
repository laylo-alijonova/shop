const pool = require('../config/db');

// Buyurtma berish
const createOrder = async (req, res) => {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    const userId = req.user.id;
    const { address, phone, payment_method = 'cash' } = req.body;

    if (!address || !phone) {
      return res.status(400).json({ message: 'Manzil va telefon raqam majburiy.' });
    }

    // Savatchadagi mahsulotlarni olish
    const cartResult = await client.query(
      `SELECT c.product_id, c.quantity, p.price, p.name
       FROM cart c JOIN products p ON c.product_id = p.id
       WHERE c.user_id = $1`,
      [userId]
    );

    if (cartResult.rows.length === 0) {
      await client.query('ROLLBACK');
      return res.status(400).json({ message: 'Savatcha bo\'sh.' });
    }

    // Jami summani hisoblash
    const total = cartResult.rows.reduce(
      (sum, item) => sum + parseFloat(item.price) * item.quantity, 0
    );

    // Buyurtma yaratish
    const orderResult = await client.query(
      `INSERT INTO orders (user_id, total, address, phone, payment_method, status)
       VALUES ($1, $2, $3, $4, $5, 'pending') RETURNING *`,
      [userId, total, address, phone, payment_method]
    );

    const orderId = orderResult.rows[0].id;

    // Buyurtma mahsulotlarini saqlash
    for (const item of cartResult.rows) {
      await client.query(
        `INSERT INTO order_items (order_id, product_id, quantity, price)
         VALUES ($1, $2, $3, $4)`,
        [orderId, item.product_id, item.quantity, item.price]
      );
    }

    // Savatchani tozalash
    await client.query('DELETE FROM cart WHERE user_id = $1', [userId]);

    await client.query('COMMIT');

    res.status(201).json({
      message: 'Buyurtma muvaffaqiyatli berildi!',
      order: orderResult.rows[0]
    });
  } catch (err) {
    await client.query('ROLLBACK');
    console.error('createOrder xatosi:', err);
    res.status(500).json({ message: 'Server xatosi.' });
  } finally {
    client.release();
  }
};

// Foydalanuvchi buyurtmalarini olish
const getMyOrders = async (req, res) => {
  try {
    const orders = await pool.query(
      `SELECT o.*, 
        json_agg(json_build_object(
          'product_id', oi.product_id,
          'name', p.name,
          'image', p.image,
          'quantity', oi.quantity,
          'price', oi.price
        )) as items
       FROM orders o
       LEFT JOIN order_items oi ON o.id = oi.order_id
       LEFT JOIN products p ON oi.product_id = p.id
       WHERE o.user_id = $1
       GROUP BY o.id
       ORDER BY o.created_at DESC`,
      [req.user.id]
    );

    res.json(orders.rows);
  } catch (err) {
    console.error('getMyOrders xatosi:', err);
    res.status(500).json({ message: 'Server xatosi.' });
  }
};

// Bitta buyurtma (foydalanuvchi o'zinikini ko'radi)
const getOrderById = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      `SELECT o.*,
        json_agg(json_build_object(
          'product_id', oi.product_id,
          'name', p.name,
          'image', p.image,
          'quantity', oi.quantity,
          'price', oi.price
        )) as items
       FROM orders o
       LEFT JOIN order_items oi ON o.id = oi.order_id
       LEFT JOIN products p ON oi.product_id = p.id
       WHERE o.id = $1 AND o.user_id = $2
       GROUP BY o.id`,
      [id, req.user.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Buyurtma topilmadi.' });
    }

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ message: 'Server xatosi.' });
  }
};

// Barcha buyurtmalar (admin)
const getAllOrders = async (req, res) => {
  try {
    const { status, limit = 20, offset = 0 } = req.query;

    let query = `
      SELECT o.*, u.name as user_name, u.email as user_email,
        json_agg(json_build_object(
          'product_id', oi.product_id,
          'name', p.name,
          'quantity', oi.quantity,
          'price', oi.price
        )) as items
      FROM orders o
      LEFT JOIN users u ON o.user_id = u.id
      LEFT JOIN order_items oi ON o.id = oi.order_id
      LEFT JOIN products p ON oi.product_id = p.id
    `;

    const params = [];
    if (status) {
      params.push(status);
      query += ` WHERE o.status = $${params.length}`;
    }

    params.push(limit, offset);
    query += ` GROUP BY o.id, u.name, u.email ORDER BY o.created_at DESC LIMIT $${params.length - 1} OFFSET $${params.length}`;

    const result = await pool.query(query, params);
    const count = await pool.query('SELECT COUNT(*) FROM orders');

    res.json({ orders: result.rows, total: parseInt(count.rows[0].count) });
  } catch (err) {
    console.error('getAllOrders xatosi:', err);
    res.status(500).json({ message: 'Server xatosi.' });
  }
};

// Buyurtma statusini yangilash (admin)
const updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const validStatuses = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: `Status noto'g'ri. Mumkin bo'lganlar: ${validStatuses.join(', ')}` });
    }

    const result = await pool.query(
      'UPDATE orders SET status = $1 WHERE id = $2 RETURNING *',
      [status, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Buyurtma topilmadi.' });
    }

    res.json({ message: 'Status yangilandi!', order: result.rows[0] });
  } catch (err) {
    res.status(500).json({ message: 'Server xatosi.' });
  }
};

// Buyurtmani o'chirish (admin)
const deleteOrder = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('DELETE FROM orders WHERE id = $1 RETURNING id', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Buyurtma topilmadi.' });
    }

    res.json({ message: 'Buyurtma o\'chirildi!' });
  } catch (err) {
    res.status(500).json({ message: 'Server xatosi.' });
  }
};

module.exports = { createOrder, getMyOrders, getOrderById, getAllOrders, updateOrderStatus, deleteOrder };
