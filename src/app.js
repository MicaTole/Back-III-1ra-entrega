const express = require('express');
const connectDB = require('./config/database');
const mocksRouter = require('./routes/mocks.router');
const adoptionRouter = require('./routes/adoption.router');
const userService = require('./services/userService');
const petService = require('./services/petService');
require('dotenv').config();

// swagger
const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('./config/swagger.json');

const app = express();
const PORT = process.env.PORT || 8080;


app.use(express.json());
app.use(express.urlencoded({ extended: true }));


connectDB();


app.use('/api/mocks', mocksRouter);
app.use('/api/adoptions', adoptionRouter);

// swagger ui
app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));


app.get('/api/users', async (req, res) => {
  try {
    const users = await userService.getAll();
    res.status(200).json({
      success: true,
      message: 'Usuarios obtenidos correctamente',
      data: users
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al obtener usuarios',
      error: error.message
    });
  }
});


app.get('/api/users/:id', async (req, res) => {
  try {
    const user = await userService.getById(req.params.id);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'Usuario no encontrado'
      });
    }
    res.status(200).json({
      success: true,
      message: 'Usuario obtenido correctamente',
      data: user
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al obtener usuario',
      error: error.message
    });
  }
});


app.get('/api/pets', async (req, res) => {
  try {
    const pets = await petService.getAll();
    res.status(200).json({
      success: true,
      message: 'Mascotas obtenidas correctamente',
      data: pets
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al obtener mascotas',
      error: error.message
    });
  }
});


app.get('/api/pets/:id', async (req, res) => {
  try {
    const pet = await petService.getById(req.params.id);
    if (!pet) {
      return res.status(404).json({
        success: false,
        message: 'Mascota no encontrada'
      });
    }
    res.status(200).json({
      success: true,
      message: 'Mascota obtenida correctamente',
      data: pet
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al obtener mascota',
      error: error.message
    });
  }
});


app.get('/', (req, res) => {
  res.json({
    message: 'Bienvenido a la API de Mocking',
    endpoints: {
      mocks: '/api/mocks',
      mockingPets: 'GET /api/mocks/mockingpets',
      mockingUsers: 'GET /api/mocks/mockingusers?cantidad=50',
      generateData: 'POST /api/mocks/generateData',
      getAllUsers: 'GET /api/users',
      getUserById: 'GET /api/users/:id',
      getAllPets: 'GET /api/pets',
      getPetById: 'GET /api/pets/:id',
      adoptPet: 'POST /api/adoptions',
      returnPet: 'DELETE /api/adoptions/:petId',
      userPets: 'GET /api/adoptions/user/:userId',
      swaggerDocs: 'GET /api/docs'
    }
  });
});


app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Ruta no encontrada'
  });
});


app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});

module.exports = app;
