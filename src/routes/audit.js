const router = require('express').Router();
const db = require('../db');

router.get('/', async (req, res) => {
  try {
    const { rows } = await db.query('SELECT * FROM audit_log ORDER BY created_at DESC');
    res.json(rows);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.post('/', async (req, res) => {
  const { action, user_name, target, detail, market } = req.body;
  try {
    const { rows } = await db.query(
      `INSERT INTO audit_log (action, user_name, target, detail, market)
       VALUES ($1,$2,$3,$4,$5) RETURNING *`,
      [action, user_name, target, detail, market]
    );
    res.status(201).json(rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;