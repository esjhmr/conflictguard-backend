const router = require('express').Router();
const db = require('../db');

router.get('/', async (req, res) => {
  try {
    const { rows } = await db.query('SELECT * FROM users ORDER BY id');
    res.json(rows);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.post('/', async (req, res) => {
  const { name, email, role, market, department, manager } = req.body;
  try {
    const { rows } = await db.query(
      `INSERT INTO users (name, email, role, market, department, manager)
       VALUES ($1,$2,$3,$4,$5,$6) RETURNING *`,
      [name, email, role, market, department, manager]
    );
    res.status(201).json(rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;