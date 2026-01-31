const express = require('express');
const router = express.Router();
const userMocking = require('../mocking/userMocking');
const petMocking = require('../mocking/petMocking');
const userService = require('../services/userService');
const petService = require('../services/petService');
const faker = require('faker');

/**
 * GET /api/mocks/mockingpets
 * Endpoint que devuelve mascotas generadas por el generador de mocks
 */
router.get('/mockingpets', async (req, res) => {
  try {
    const pets = petMocking.generatePets(50);
    res.status(200).json({
      success: true,
      message: '50 mascotas generadas exitosamente',
      data: pets
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al generar mascotas',
      error: error.message
    });
  }
});

/**
 * GET /api/mocks/mockingusers
 * Endpoint que devuelve usuarios generados por el generador de mocks
 * Parámetro query: cantidad (por defecto 50)
 */
router.get('/mockingusers', async (req, res) => {
  try {
    const cantidad = parseInt(req.query.cantidad) || 50;
    
    if (cantidad < 1 || cantidad > 1000) {
      return res.status(400).json({
        success: false,
        message: 'La cantidad debe estar entre 1 y 1000'
      });
    }

    const users = userMocking.generateUsers(cantidad);
    
    res.status(200).json({
      success: true,
      message: `${cantidad} usuarios generados exitosamente`,
      data: users
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al generar usuarios',
      error: error.message
    });
  }
});

/**
 * POST /api/mocks/generateData
 * Endpoint que genera e inserta datos en la base de datos
 * Body: { users: number, pets: number }
 */
router.post('/generateData', async (req, res) => {
  try {
    const { users, pets } = req.body;

    
    if (typeof users !== 'number' || typeof pets !== 'number') {
      return res.status(400).json({
        success: false,
        message: 'Los parámetros "users" y "pets" deben ser números'
      });
    }

    if (users < 0 || pets < 0) {
      return res.status(400).json({
        success: false,
        message: 'Los valores deben ser mayores o iguales a 0'
      });
    }

    if (users > 1000 || pets > 1000) {
      return res.status(400).json({
        success: false,
        message: 'El límite máximo es 1000 registros por tipo'
      });
    }

    let insertedUsers = [];
    let insertedPets = [];

    
    if (users > 0) {
      const generatedUsers = userMocking.generateUsers(users);
      insertedUsers = await userService.createMany(generatedUsers);
    }

    
    if (pets > 0) {
      const generatedPets = petMocking.generatePets(pets);
      insertedPets = await petService.createMany(generatedPets);
    }

    res.status(201).json({
      success: true,
      message: 'Datos generados e insertados correctamente',
      data: {
        usersInserted: insertedUsers.length,
        petsInserted: insertedPets.length,
        users: insertedUsers,
        pets: insertedPets
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al generar e insertar datos',
      error: error.message
    });
  }
});

module.exports = router;
