const express = require('express');
const router = express.Router();
const Goal = require('../models/Goal');
const { validarItem, validarId } = require('../middlewares/validar');

// GET
router.get('/getGoals', async (req, res) => {
  try {
    const items = await Goal.find();
    res.status(200).json(items);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener las metas' });
  }
});

// POST: validarItem revisa tipos, largo y formato antes de guardar
router.post('/addGoal', validarItem, async (req, res) => {
  try {
    const nuevo = new Goal(req.item);
    await nuevo.save();
    res.status(200).json(nuevo);
  } catch (error) {
    res.status(500).json({ error: 'Error al agregar la meta' });
  }
});

// DELETE: validarId rechaza ids que no son ObjectId validos
router.delete('/removeGoal/:id', validarId, async (req, res) => {
  try {
    const eliminado = await Goal.findByIdAndDelete(req.params.id);
    if (!eliminado) {
      return res.status(404).json({ error: 'Meta no encontrada' });
    }
    res.status(200).json({ message: 'Meta eliminada correctamente' });
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar la meta' });
  }
});

module.exports = router;
