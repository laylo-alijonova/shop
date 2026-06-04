// const NewArrival = require('../models/NewArrival');

// // GET /api/new-arrivals  (public - faqat active rasmlar)
// const getNewArrivals = async (req, res) => {
//   try {
//     const items = await NewArrival.findActive();
//     res.json({ newArrivals: items, total: items.length });
//   } catch (err) {
//     res.status(500).json({ message: 'Server xatosi.' });
//   }
// };

// // GET /api/new-arrivals/all  (admin - barchasi)
// const getAllNewArrivals = async (req, res) => {
//   try {
//     const items = await NewArrival.findAll();
//     res.json({ newArrivals: items, total: items.length });
//   } catch (err) {
//     res.status(500).json({ message: 'Server xatosi.' });
//   }
// };

// // GET /api/new-arrivals/:id
// const getNewArrivalById = async (req, res) => {
//   try {
//     const item = await NewArrival.findById(req.params.id);
//     if (!item) return res.status(404).json({ message: 'New Arrival topilmadi.' });
//     res.json(item);
//   } catch (err) {
//     res.status(500).json({ message: 'Server xatosi.' });
//   }
// };

// // POST /api/new-arrivals  (admin)
// const createNewArrival = async (req, res) => {
//   try {
//     const item = await NewArrival.create(req.body);
//     res.status(201).json({ message: 'New Arrival muvaffaqiyatli yaratildi!', newArrival: item });
//   } catch (err) {
//     console.error('createNewArrival xatosi:', err);
//     res.status(500).json({ message: 'Server xatosi.' });
//   }
// };

// // PUT /api/new-arrivals/:id  (admin)
// const updateNewArrival = async (req, res) => {
//   try {
//     const item = await NewArrival.update(req.params.id, req.body);
//     if (!item) return res.status(404).json({ message: 'New Arrival topilmadi.' });
//     res.json({ message: 'New Arrival yangilandi!', newArrival: item });
//   } catch (err) {
//     res.status(500).json({ message: 'Server xatosi.' });
//   }
// };

// // DELETE /api/new-arrivals/:id  (admin)
// const deleteNewArrival = async (req, res) => {
//   try {
//     const deleted = await NewArrival.delete(req.params.id);
//     if (!deleted) return res.status(404).json({ message: 'New Arrival topilmadi.' });
//     res.json({ message: 'New Arrival o\'chirildi!' });
//   } catch (err) {
//     res.status(500).json({ message: 'Server xatosi.' });
//   }
// };

// // PATCH /api/new-arrivals/:id/toggle  (admin)
// const toggleNewArrival = async (req, res) => {
//   try {
//     const item = await NewArrival.toggleActive(req.params.id);
//     if (!item) return res.status(404).json({ message: 'New Arrival topilmadi.' });
//     const status = item.is_active ? 'faollashtirildi' : 'o\'chirildi';
//     res.json({ message: `New Arrival ${status}!`, newArrival: item });
//   } catch (err) {
//     res.status(500).json({ message: 'Server xatosi.' });
//   }
// };

// module.exports = {
//   getNewArrivals,
//   getAllNewArrivals,
//   getNewArrivalById,
//   createNewArrival,                                                                                        
//   updateNewArrival,
//   deleteNewArrival,
//   toggleNewArrival,
// };
