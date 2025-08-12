const express = require('express');
const router = express.Router();

// Static fallback data
const menuData = {
  cakes: [
    { name: "Chocolate Truffle Cake", price: 550 },
    { name: "Red Velvet Cake", price: 600 },
    { name: "Black Forest Cake", price: 500 }
  ],
  pastries: [
    { name: "Chocolate Pastry", price: 80 },
    { name: "Strawberry Pastry", price: 85 },
    { name: "Vanilla Pastry", price: 75 }
  ],
  birthdayProps: [
    { name: "Birthday Candles", price: 50 },
    { name: "Party Hats (Pack of 5)", price: 120 },
    { name: "Balloons (Pack of 10)", price: 150 }
  ]
};

// GET /menu
router.get('/', async (req, res) => {
  try {
    res.json(menuData);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch menu' });
  }
});

module.exports = router;
