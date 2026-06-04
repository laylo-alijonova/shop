// Validation: New Arrival CRUD

const validateCreateNewArrival = (req, res, next) => {
  const { title, image, link, sort_order } = req.body;
  const errors = [];

  // Sarlavha
  if (!title || typeof title !== 'string') {
    errors.push('Sarlavha kiritilishi shart.');
  } else if (title.trim().length < 2) {
    errors.push('Sarlavha kamida 2 ta belgidan iborat bo\'lishi kerak.');
  } else if (title.trim().length > 200) {
    errors.push('Sarlavha 200 ta belgidan oshmasligi kerak.');
  }

  // Rasm URL
  if (!image || typeof image !== 'string') {
    errors.push('Rasm URL kiritilishi shart.');
  } else {
    const urlRegex = /^https?:\/\/.+/;
    if (!urlRegex.test(image.trim())) {
      errors.push('Rasm URL to\'g\'ri formatda bo\'lishi kerak (https://...).');
    }
  }

  // Havola (ixtiyoriy)
  if (link !== undefined && link !== null && link !== '') {
    if (typeof link !== 'string') {
      errors.push('Havola matn bo\'lishi kerak.');
    } else if (link.length > 500) {
      errors.push('Havola URL juda uzun.');
    }
  }

  // Tartib raqami (ixtiyoriy)
  if (sort_order !== undefined && sort_order !== null && sort_order !== '') {
    if (isNaN(sort_order) || parseInt(sort_order) < 0) {
      errors.push('Tartib raqami 0 yoki undan katta bo\'lishi kerak.');
    }
  }

  if (errors.length > 0) {
    return res.status(400).json({ message: errors[0], errors });
  }
  next();
};

const validateUpdateNewArrival = (req, res, next) => {
  const { title, image, link, sort_order, is_active } = req.body;
  const errors = [];

  if (!title || typeof title !== 'string' || title.trim().length < 2) {
    errors.push('Sarlavha kamida 2 ta belgidan iborat bo\'lishi kerak.');
  } else if (title.trim().length > 200) {
    errors.push('Sarlavha 200 ta belgidan oshmasligi kerak.');
  }

  if (!image || !/^https?:\/\/.+/.test(image.trim())) {
    errors.push('Rasm URL to\'g\'ri formatda bo\'lishi kerak (https://...).');
  }

  if (sort_order !== undefined && (isNaN(sort_order) || parseInt(sort_order) < 0)) {
    errors.push('Tartib raqami 0 yoki undan katta bo\'lishi kerak.');
  }

  if (is_active !== undefined && typeof is_active !== 'boolean') {
    errors.push('is_active true yoki false bo\'lishi kerak.');
  }

  if (errors.length > 0) {
    return res.status(400).json({ message: errors[0], errors });
  }
  next();
};

module.exports = { validateCreateNewArrival, validateUpdateNewArrival };
