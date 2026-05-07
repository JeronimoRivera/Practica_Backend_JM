const express = require('express');
const router = express.Router();

router.get('/properties', (req, res) => {
  res.json({ mensaje: 'Conexión exitosa' });
});

module.exports = router;
