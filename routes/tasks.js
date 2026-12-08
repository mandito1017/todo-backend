const express = require('express');
const router = express.Router();
const Task = require('../models/Task');
const { validarItem, validarId } = require('../middlewares/validar');

// GET
router.get('/getTasks', async (req, res) => {
  try {
    const items = await Task.find();
    res.status(200).json(items);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener las tareas' });
  }
});

// POST: validarItem revisa tipos, largo y formato antes de guardar
router.post('/addTask', validarItem, async (req, res) => {
  try {
    const nuevo = new Task(req.item);
    await nuevo.save();
    res.status(200).json(nuevo);
  } catch (error) {
    res.status(500).json({ error: 'Error al agregar la tarea' });
  }
});

// DELETE: validarId rechaza ids que no son ObjectId validos
router.delete('/removeTask/:id', validarId, async (req, res) => {
  try {
    const eliminado = await Task.findByIdAndDelete(req.params.id);
    if (!eliminado) {
      return res.status(404).json({ error: 'Tarea no encontrada' });
    }
    res.status(200).json({ message: 'Tarea eliminada correctamente' });
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar la tarea' });
  }
});

module.exports = router;
