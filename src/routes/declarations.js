const router = require('express').Router();
const db = require('../db');

router.get('/', async (req, res) => {
  try {
    const { rows } = await db.query('SELECT * FROM declarations ORDER BY created_at DESC');
    res.json(rows);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.post('/', async (req, res) => {
  const { id, type, declarant_id, market, status, details, comments } = req.body;
  try {
    const { rows } = await db.query(
      `INSERT INTO declarations (id, type, declarant_id, market, status, details, comments)
       VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING *`,
      [id, type, declarant_id, market, status, JSON.stringify(details||{}), JSON.stringify(comments||[])]
    );
    res.status(201).json(rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.put('/:id', async (req, res) => {
  const { status, details, comments } = req.body;
  try {
    const { rows } = await db.query(
      `UPDATE declarations SET status=$1, details=$2, comments=$3, updated_at=NOW()
       WHERE id=$4 RETURNING *`,
      [status, JSON.stringify(details||{}), JSON.stringify(comments||[]), req.params.id]
    );
    res.json(rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;