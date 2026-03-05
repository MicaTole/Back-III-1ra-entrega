const express = require('express');
const router = express.Router();
const adoptionService = require('../services/adoptionService');

/**
 * POST /api/adoptions
 * body: { userId, petId }
 * Adopta una mascota asociándola al usuario
 */
router.post('/', async (req, res) => {
  try {
    const { userId, petId } = req.body;
    if (!userId || !petId) {
      return res.status(400).json({
        success: false,
        message: 'Se requieren userId y petId en el body'
      });
    }

    const { user, pet } = await adoptionService.adopt(userId, petId);
    res.status(200).json({
      success: true,
      message: 'Mascota adoptada correctamente',
      data: { user, pet }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error en la adopción',
      error: error.message
    });
  }
});

/**
 * DELETE /api/adoptions/:petId
 * Devuelve / desasocia una mascota adoptada
 */
router.delete('/:petId', async (req, res) => {
  try {
    const { petId } = req.params;
    const { user, pet } = await adoptionService.unadopt(petId);
    res.status(200).json({
      success: true,
      message: 'Mascota devuelta correctamente',
      data: { user, pet }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al devolver mascota',
      error: error.message
    });
  }
});

/**
 * GET /api/adoptions/user/:userId
 * Obtiene mascotas adoptadas por un usuario
 */
router.get('/user/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const pets = await adoptionService.getByUser(userId);
    res.status(200).json({
      success: true,
      message: 'Mascotas del usuario obtenidas correctamente',
      data: pets
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al obtener mascotas del usuario',
      error: error.message
    });
  }
});

module.exports = router;