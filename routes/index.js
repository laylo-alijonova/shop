const express = require('express');
const router = express.Router();

const { register, login, getMe } = require('../controllers/authController');
const { getProducts, getProductById, createProduct, updateProduct, deleteProduct } = require('../controllers/productController');
const { getCategories, createCategory, deleteCategory } = require('../controllers/categoryController');
const { getCart, addToCart, updateCartItem, removeFromCart, clearCart } = require('../controllers/cartController');
const { getLiked, toggleLike } = require('../controllers/likedController');
const { createOrder, getMyOrders, getOrderById, getAllOrders, updateOrderStatus, deleteOrder } = require('../controllers/orderController');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');
const { getNewArrivals, getAllNewArrivals, getNewArrivalById, createNewArrival, updateNewArrival, deleteNewArrival, toggleNewArrival } = require('../controllers/newArrivalController');

router.post('/auth/register', register);
router.post('/auth/login', login);
router.get('/auth/me', authMiddleware, getMe);

router.get('/products', getProducts);
router.get('/products/:id', getProductById);
router.post('/products', adminMiddleware, createProduct);
router.put('/products/:id', adminMiddleware, updateProduct);
router.delete('/products/:id', adminMiddleware, deleteProduct);

router.get('/categories', getCategories);
router.post('/categories', adminMiddleware, createCategory);
router.delete('/categories/:id', adminMiddleware, deleteCategory);

const { validateCreateNewArrival, validateUpdateNewArrival } = require('../validation/newArrivalValidation');

router.get('/cart', authMiddleware, getCart);
router.post('/cart', authMiddleware, addToCart);
router.put('/cart/:id', authMiddleware, updateCartItem);
router.delete('/cart/:id', authMiddleware, removeFromCart);
router.delete('/cart', authMiddleware, clearCart);

router.get('/liked', authMiddleware, getLiked);
router.post('/liked', authMiddleware, toggleLike);

router.post('/orders', authMiddleware, createOrder);          
router.get('/orders/my', authMiddleware, getMyOrders);        
router.get('/orders/:id', authMiddleware, getOrderById);      
router.get('/orders', adminMiddleware, getAllOrders);         
router.put('/orders/:id/status', adminMiddleware, updateOrderStatus); 
router.delete('/orders/:id', adminMiddleware, deleteOrder);

// router.get('/new-arrivals', getNewArrivals);                                                        
// router.get('/new-arrivals/all', adminMiddleware, getAllNewArrivals);                                
// router.get('/new-arrivals/:id', getNewArrivalById);                                                
// router.post('/new-arrivals', adminMiddleware, validateCreateNewArrival, createNewArrival);           
// router.put('/new-arrivals/:id', adminMiddleware, validateUpdateNewArrival, updateNewArrival);        
// router.delete('/new-arrivals/:id', adminMiddleware, deleteNewArrival);                              
// router.patch('/new-arrivals/:id/toggle', adminMiddleware, toggleNewArrival);  

module.exports = router;
