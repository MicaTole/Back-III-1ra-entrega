const Pet = require('../models/Pet');

class PetService {
  async getAll() {
    try {
      const pets = await Pet.find().populate('owner');
      return pets;
    } catch (error) {
      throw new Error(`Error al obtener mascotas: ${error.message}`);
    }
  }

  async getById(id) {
    try {
      const pet = await Pet.findById(id).populate('owner');
      return pet;
    } catch (error) {
      throw new Error(`Error al obtener mascota: ${error.message}`);
    }
  }

  async create(petData) {
    try {
      const pet = new Pet(petData);
      await pet.save();
      return pet;
    } catch (error) {
      throw new Error(`Error al crear mascota: ${error.message}`);
    }
  }

  async createMany(petsData) {
    try {
      const pets = await Pet.insertMany(petsData);
      return pets;
    } catch (error) {
      throw new Error(`Error al crear múltiples mascotas: ${error.message}`);
    }
  }

  async update(id, petData) {
    try {
      const pet = await Pet.findByIdAndUpdate(id, petData, { new: true });
      return pet;
    } catch (error) {
      throw new Error(`Error al actualizar mascota: ${error.message}`);
    }
  }

  async delete(id) {
    try {
      const pet = await Pet.findByIdAndDelete(id);
      return pet;
    } catch (error) {
      throw new Error(`Error al eliminar mascota: ${error.message}`);
    }
  }
}

module.exports = new PetService();
