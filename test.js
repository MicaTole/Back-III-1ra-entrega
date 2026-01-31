const axios = require('axios');

const BASE_URL = 'http://localhost:8080';

//usé ayuda


const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m'
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

async function testAPI() {
  log('\n╔════════════════════════════════════════════════════════════════╗', 'cyan');
  log('║           PRUEBAS DE API - MOCKING USERS & PETS                ║', 'cyan');
  log('╚════════════════════════════════════════════════════════════════╝', 'cyan');

  try {
    // 
    log('\n[TEST 1] Verificando conexión al servidor...', 'blue');
    try {
      const homeResponse = await axios.get(`${BASE_URL}/`);
      log('✅ Servidor activo y respondiendo', 'green');
    } catch (error) {
      log('❌ No se puede conectar al servidor', 'red');
      log('Asegúrate de que el servidor está corriendo con: npm start', 'yellow');
      process.exit(1);
    }

    
    log('\n[TEST 2] Generando 5 mascotas (sin insertar)...', 'blue');
    const petsResponse = await axios.get(`${BASE_URL}/api/mocks/mockingpets`);
    log(`✅ Se generaron ${petsResponse.data.data.length} mascotas`, 'green');
    log(`Ejemplo de mascota: ${JSON.stringify(petsResponse.data.data[0], null, 2)}`, 'cyan');

    
    log('\n[TEST 3] Generando 3 usuarios (sin insertar)...', 'blue');
    const usersResponse = await axios.get(`${BASE_URL}/api/mocks/mockingusers?cantidad=3`);
    log(`✅ Se generaron ${usersResponse.data.data.length} usuarios`, 'green');
    const exampleUser = usersResponse.data.data[0];
    log(`Ejemplo de usuario:`, 'cyan');
    log(`  - Nombre: ${exampleUser.first_name} ${exampleUser.last_name}`, 'cyan');
    log(`  - Email: ${exampleUser.email}`, 'cyan');
    log(`  - Role: ${exampleUser.role}`, 'cyan');
    log(`  - Pets vacío: ${exampleUser.pets.length === 0}`, 'cyan');
    log(`  - Contraseña encriptada: ${exampleUser.password.substring(0, 20)}...`, 'cyan');

    
    log('\n[TEST 4] Generando e insertando 3 usuarios y 5 mascotas...', 'blue');
    const generateResponse = await axios.post(`${BASE_URL}/api/mocks/generateData`, {
      users: 3,
      pets: 5
    });
    log(`✅ Se insertaron ${generateResponse.data.data.usersInserted} usuarios`, 'green');
    log(`✅ Se insertaron ${generateResponse.data.data.petsInserted} mascotas`, 'green');

    
    log('\n[TEST 5] Obteniendo usuarios de la BD...', 'blue');
    const userListResponse = await axios.get(`${BASE_URL}/api/users`);
    log(`✅ Se encontraron ${userListResponse.data.data.length} usuarios en la BD`, 'green');
    if (userListResponse.data.data.length > 0) {
      const user = userListResponse.data.data[0];
      log(`Primer usuario en BD:`, 'cyan');
      log(`  - ID: ${user._id}`, 'cyan');
      log(`  - Nombre: ${user.first_name} ${user.last_name}`, 'cyan');
      log(`  - Email: ${user.email}`, 'cyan');
      log(`  - Role: ${user.role}`, 'cyan');
      log(`  - Mascotas: ${user.pets.length}`, 'cyan');
    }

    
    log('\n[TEST 6] Obteniendo mascotas de la BD...', 'blue');
    const petListResponse = await axios.get(`${BASE_URL}/api/pets`);
    log(`✅ Se encontraron ${petListResponse.data.data.length} mascotas en la BD`, 'green');
    if (petListResponse.data.data.length > 0) {
      const pet = petListResponse.data.data[0];
      log(`Primera mascota en BD:`, 'cyan');
      log(`  - ID: ${pet._id}`, 'cyan');
      log(`  - Nombre: ${pet.name}`, 'cyan');
      log(`  - Especie: ${pet.specie}`, 'cyan');
      log(`  - Adoptada: ${pet.adopted}`, 'cyan');
      log(`  - Propietario: ${pet.owner || 'Sin asignar'}`, 'cyan');
    }

    
    log('\n[TEST 7] Obteniendo un usuario específico por ID...', 'blue');
    if (userListResponse.data.data.length > 0) {
      const userId = userListResponse.data.data[0]._id;
      const singleUserResponse = await axios.get(`${BASE_URL}/api/users/${userId}`);
      log(`✅ Usuario obtenido correctamente`, 'green');
      log(`ID: ${singleUserResponse.data.data._id}`, 'cyan');
    } else {
      log('⚠️ No hay usuarios para obtener por ID', 'yellow');
    }

    
    log('\n[TEST 8] Obteniendo una mascota específica por ID...', 'blue');
    if (petListResponse.data.data.length > 0) {
      const petId = petListResponse.data.data[0]._id;
      const singlePetResponse = await axios.get(`${BASE_URL}/api/pets/${petId}`);
      log(`✅ Mascota obtenida correctamente`, 'green');
      log(`ID: ${singlePetResponse.data.data._id}`, 'cyan');
    } else {
      log('⚠️ No hay mascotas para obtener por ID', 'yellow');
    }

    
    log('\n╔════════════════════════════════════════════════════════════════╗', 'cyan');
    log('║                    PRUEBAS COMPLETADAS                         ║', 'cyan');
    log('╚════════════════════════════════════════════════════════════════╝', 'cyan');
    log('\n✅ TODOS LOS TESTS PASARON CORRECTAMENTE', 'green');
    log('\nResumen de datos en BD:', 'cyan');
    log(`  - Total de usuarios: ${userListResponse.data.data.length}`, 'cyan');
    log(`  - Total de mascotas: ${petListResponse.data.data.length}`, 'cyan');
    log('\nEndpoints disponibles:', 'cyan');
    log(`  GET  ${BASE_URL}/api/mocks/mockingpets`, 'cyan');
    log(`  GET  ${BASE_URL}/api/mocks/mockingusers?cantidad=50`, 'cyan');
    log(`  POST ${BASE_URL}/api/mocks/generateData`, 'cyan');
    log(`  GET  ${BASE_URL}/api/users`, 'cyan');
    log(`  GET  ${BASE_URL}/api/pets`, 'cyan');
    log('\n');

  } catch (error) {
    log(`\n❌ Error durante las pruebas:`, 'red');
    if (error.response) {
      log(`Status: ${error.response.status}`, 'red');
      log(`Mensaje: ${JSON.stringify(error.response.data, null, 2)}`, 'red');
    } else {
      log(`${error.message}`, 'red');
    }
    process.exit(1);
  }
}


testAPI();
