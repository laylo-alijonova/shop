const { body, param } = require("express-validator");

const addToCartValidation = [
  body("product_id")
    .notEmpty()
    .withMessage("product_id majburiy")
    .isInt({ min: 1 })
    .withMessage("product_id son bo'lishi kerak"),

  body("quantity")
    .optional()
    .isInt({ min: 1 })
    .withMessage("quantity kamida 1 bo'lishi kerak"),
];

const updateCartValidation = [
  param("id")
    .isInt({ min: 1 })
    .withMessage("ID noto'g'ri"),

  body("quantity")
    .notEmpty()
    .withMessage("quantity majburiy")
    .isInt({ min: 0 })
    .withMessage("quantity 0 yoki undan katta bo'lishi kerak"),
];

const removeCartValidation = [
  param("id")
    .isInt({ min: 1 })
    .withMessage("ID noto'g'ri"),
];

module.exports = {
  addToCartValidation,
  updateCartValidation,
  removeCartValidation,
};