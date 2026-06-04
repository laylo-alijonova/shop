const { body } = require("express-validator");

const registerValidation = [
  body("name")
    .notEmpty()
    .withMessage("Ism kiritilishi shart")
    .isLength({ min: 3, max: 50 })
    .withMessage("Ism 3-50 ta belgi oralig'ida bo'lishi kerak"),

  body("email")
    .notEmpty()
    .withMessage("Email kiritilishi shart")
    .isEmail()
    .withMessage("Email noto'g'ri formatda"),

  body("password")
    .notEmpty()
    .withMessage("Parol kiritilishi shart")
    .isLength({ min: 6 })
    .withMessage("Parol kamida 6 ta belgidan iborat bo'lishi kerak"),
];

const loginValidation = [
  body("email")
    .notEmpty()
    .withMessage("Email kiritilishi shart")
    .isEmail()
    .withMessage("Email noto'g'ri formatda"),

  body("password")
    .notEmpty()
    .withMessage("Parol kiritilishi shart"),
];

module.exports = {
  registerValidation,
  loginValidation,
};