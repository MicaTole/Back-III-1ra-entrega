const faker = require('faker');

class PetMocking {
  /**
   * Genera mascotas ficticias
   * @param {number} quantity - Cantidad de mascotas a generar
   * @returns {Array} Array de mascotas generadas
   */
  generatePets(quantity) {
    const pets = [];
    const species = ['Perro', 'Gato', 'Conejo', 'Hamster', 'Pajaro', 'Tortuga', 'Pez', 'Chinchilla'];

    for (let i = 0; i < quantity; i++) {
      const pet = {
        name: faker.name.firstName(),
        specie: species[Math.floor(Math.random() * species.length)],
        birthDate: faker.date.past(),
        adopted: false,
        owner: null,
        image: faker.image.imageUrl()
      };
      pets.push(pet);
    }

    return pets;
  }
}

module.exports = new PetMocking();
